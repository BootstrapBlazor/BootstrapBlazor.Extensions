import "./microsoft.cognitiveservices.speech.sdk.bundle-min.js";

let recognitionSession;
let synthesisSession;

const createSpeechConfig = (token, endpoint, isTranslation = false) => {
    const factory = isTranslation ? SpeechSDK.SpeechTranslationConfig : SpeechSDK.SpeechConfig;
    const config = factory.fromEndpoint(new URL(endpoint));
    config.authorizationToken = token;
    return config;
};

const invokeCallback = (obj, method, label, ...args) =>
    obj.invokeMethodAsync(method, ...args)
        .catch(error => console.error(`${label} callback failed.`, error));

const redactToken = (message, token) => {
    const text = String(message);
    return token
        ? text.replaceAll(token, "[redacted]").replaceAll(encodeURIComponent(token), "[redacted]")
        : text;
};

const toPromise = fn => new Promise((resolve, reject) => fn(resolve, reject));

const ensureRecognitionIdle = () => {
    if (recognitionSession) throw new Error("Speech recognition is already in progress on this page.");
};

const takeRecognizer = id => {
    if (recognitionSession?.id !== id) return;
    const current = recognitionSession.recognizer;
    recognitionSession = undefined;
    return current;
};

export function bb_azure_speech_recognizeOnce(id, obj, method, token, endpoint, recognitionLanguage, targetLanguage) {
    ensureRecognitionIdle();
    const normalizedTargetLanguage = targetLanguage?.trim() || "";
    const isTranslation = normalizedTargetLanguage.length > 0;
    const speechConfig = createSpeechConfig(token, endpoint, isTranslation);
    speechConfig.speechRecognitionLanguage = recognitionLanguage;
    if (isTranslation) {
        speechConfig.addTargetLanguage(normalizedTargetLanguage);
    }

    const audioConfig = SpeechSDK.AudioConfig.fromDefaultMicrophoneInput();
    const notify = (status, payload) => invokeCallback(obj, method, "Speech recognition", id, status, payload);
    const recognizer = isTranslation
        ? new SpeechSDK.TranslationRecognizer(speechConfig, audioConfig)
        : new SpeechSDK.SpeechRecognizer(speechConfig, audioConfig);
    recognitionSession = { id, recognizer };

    try {
        recognizer.recognizeOnceAsync(
            result => {
                const current = takeRecognizer(id);
                if (!current) return;
                current.close();

                if (result.reason === SpeechSDK.ResultReason.TranslatedSpeech) {
                    const translatedText = result.translations?.get(normalizedTargetLanguage)
                        ?? (result.translations?.languages?.length ? result.translations.get(result.translations.languages[0]) : undefined);
                    notify("Finished", translatedText ?? result.text);
                } else if (result.reason === SpeechSDK.ResultReason.RecognizedSpeech) {
                    notify("Finished", result.text);
                } else if (result.reason === SpeechSDK.ResultReason.Canceled) {
                    const details = SpeechSDK.CancellationDetails.fromResult(result);
                    notify("Error", redactToken(details.errorDetails || String(details.reason), token));
                } else {
                    notify("Error", "NoMatch");
                }
            },
            err => {
                const current = takeRecognizer(id);
                if (!current) return;
                current.close();
                notify("Error", redactToken(err, token));
            });
    } catch (error) {
        takeRecognizer(id)?.close();
        throw error;
    }
}

export function bb_azure_close_recognizer(id) {
    takeRecognizer(id)?.close();
}

export async function bb_azure_start_continuous_recognition(id, obj, method, token, endpoint, recognitionLanguage) {
    ensureRecognitionIdle();
    const speechConfig = createSpeechConfig(token, endpoint);
    speechConfig.speechRecognitionLanguage = recognitionLanguage;

    const current = new SpeechSDK.SpeechRecognizer(speechConfig, SpeechSDK.AudioConfig.fromDefaultMicrophoneInput());
    const session = { id, recognizer: current, notifications: Promise.resolve(), closing: undefined, stopping: false };
    recognitionSession = session;

    const notify = (status, text) => {
        session.notifications = session.notifications.then(() =>
            invokeCallback(obj, method, "Speech recognition", id, status, text));
    };

    session.finish = () => {
        if (session.closing) return session.closing;
        session.closing = toPromise((resolve, reject) => current.close(resolve, reject))
            .catch(error => notify("Error", String(error)))
            .then(() => {
                if (!session.stopping) notify("Closed", null);
                return session.notifications;
            })
            .finally(() => {
                if (recognitionSession === session) recognitionSession = undefined;
            });
        return session.closing;
    };

    current.recognizing = (_, event) => notify("Recognizing", event.result.text);
    current.recognized = (_, event) => {
        if (event.result.reason === SpeechSDK.ResultReason.RecognizedSpeech) {
            notify("Recognized", event.result.text);
        } else if (event.result.reason === SpeechSDK.ResultReason.NoMatch) {
            notify("Recognizing", "");
        }
    };
    current.canceled = (_, event) => {
        if (event.reason === SpeechSDK.CancellationReason.Error) {
            notify("Error", redactToken(event.errorDetails || event.errorCode, current.authorizationToken));
        }
        if (!session.stopping) session.finish();
    };
    current.sessionStopped = () => {
        if (!session.stopping) session.finish();
    };

    try {
        await toPromise((resolve, reject) => current.startContinuousRecognitionAsync(resolve, reject));
    } catch (error) {
        await session.finish();
        throw error;
    }
}

export async function bb_azure_stop_continuous_recognition(id) {
    const session = recognitionSession;
    if (session?.id !== id) return;
    if (session.closing) return session.closing;

    session.stopping = true;
    try {
        await toPromise((resolve, reject) => session.recognizer.stopContinuousRecognitionAsync(resolve, reject));
    } finally {
        await session.finish();
    }
}

export function bb_azure_update_recognizer_token(id, token) {
    if (recognitionSession?.id === id && !recognitionSession.closing) recognitionSession.recognizer.authorizationToken = token;
}

export async function bb_azure_speech_synthesizerOnce(id, obj, method, token, endpoint, synthesizerLanguage, voiceName, inputText) {
    if (synthesisSession) throw new Error("Speech synthesis is already in progress on this page.");

    const speechConfig = createSpeechConfig(token, endpoint);
    speechConfig.speechSynthesisLanguage = synthesizerLanguage;
    if (voiceName) speechConfig.speechSynthesisVoiceName = voiceName;

    const player = new SpeechSDK.SpeakerAudioDestination();
    const synthesizer = new SpeechSDK.SpeechSynthesizer(speechConfig, SpeechSDK.AudioConfig.fromSpeakerOutput(player));
    const session = { id, player, stopping: false, synthesisCompleted: false, audioEnded: false };
    synthesisSession = session;
    const isActive = () => synthesisSession === session && !session.stopping;
    const notify = (status, error) => invokeCallback(obj, method, "Speech synthesis", id, status, error);
    session.close = () => session.closing ??= toPromise((resolve, reject) => synthesizer.close(resolve, reject));
    const abort = async error => {
        if (!isActive()) return;
        try {
            await bb_azure_close_synthesizer(id);
        } catch (closeError) {
            if (error !== closeError) error = `${error}: ${closeError}`;
        }
        notify("Error", redactToken(error, token));
    };
    const finish = () => {
        if (isActive() && session.synthesisCompleted && session.audioEnded) {
            synthesisSession = undefined;
            notify("Finished", null);
        }
    };

    player.onAudioEnd = () => {
        if (!isActive()) return;
        session.audioEnded = true;
        finish();
    };

    try {
        synthesizer.speakTextAsync(
            inputText,
            async result => {
                if (!isActive()) return;
                if (result.reason === SpeechSDK.ResultReason.SynthesizingAudioCompleted) {
                    try {
                        await session.close();
                    } catch (error) {
                        await abort(error);
                        return;
                    }
                    if (!isActive()) return;
                    session.synthesisCompleted = true;
                    notify("Synthesizer", null);
                    finish();
                } else {
                    const details = SpeechSDK.CancellationDetails.fromResult(result);
                    const code = SpeechSDK.CancellationErrorCode[details.ErrorCode];
                    const message = [code !== "NoError" ? code : null, details.errorDetails].filter(Boolean).join(": ");
                    abort(message || String(details.reason));
                }
            },
            abort);
    } catch (error) {
        await bb_azure_close_synthesizer(id);
        throw error;
    }
}

export async function bb_azure_close_synthesizer(id) {
    const session = synthesisSession;
    if (session?.id !== id) return;

    session.stopping = true;
    try {
        session.player.pause();
        await session.close();
    } finally {
        if (synthesisSession === session) synthesisSession = undefined;
    }
}
