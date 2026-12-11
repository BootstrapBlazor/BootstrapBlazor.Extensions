import "./microsoft.cognitiveservices.speech.sdk.bundle-min.js";

let recognizer;
let continuousRecognition;
let synthesisSession;

const createSpeechConfig = (token, endpoint, isTranslation = false) => {
    const factory = isTranslation ? SpeechSDK.SpeechTranslationConfig : SpeechSDK.SpeechConfig;
    const config = factory.fromEndpoint(new URL(endpoint));
    config.authorizationToken = token;
    return config;
};

const invokeCallback = (obj, method, status, payload, label) =>
    obj.invokeMethodAsync(method, status, payload)
        .catch(error => console.error(`${label} callback failed.`, error));

const redactToken = (message, token) => {
    const text = String(message);
    return token
        ? text.replaceAll(token, "[redacted]").replaceAll(encodeURIComponent(token), "[redacted]")
        : text;
};

const toPromise = fn => new Promise((resolve, reject) => fn(resolve, reject));

const takeRecognizer = () => {
    const current = recognizer;
    recognizer = undefined;
    return current;
};

export function bb_azure_speech_recognizeOnce(obj, method, token, endpoint, recognitionLanguage, targetLanguage) {
    const isTranslation = targetLanguage !== null;
    const speechConfig = createSpeechConfig(token, endpoint, isTranslation);
    speechConfig.speechRecognitionLanguage = recognitionLanguage;
    if (isTranslation) {
        speechConfig.addTargetLanguage(targetLanguage);
    }

    const audioConfig = SpeechSDK.AudioConfig.fromDefaultMicrophoneInput();
    const notify = (status, payload) => invokeCallback(obj, method, status, payload, "Speech recognition");
    recognizer = isTranslation
        ? new SpeechSDK.TranslationRecognizer(speechConfig, audioConfig)
        : new SpeechSDK.SpeechRecognizer(speechConfig, audioConfig);

    try {
        recognizer.recognizeOnceAsync(
            result => {
                const current = takeRecognizer();
                if (!current) return;
                current.close();

                if (result.reason === SpeechSDK.ResultReason.TranslatedSpeech || result.reason === SpeechSDK.ResultReason.RecognizedSpeech) {
                    notify("Finished", result.text);
                } else if (result.reason === SpeechSDK.ResultReason.Canceled) {
                    const details = SpeechSDK.CancellationDetails.fromResult(result);
                    notify("Error", details.errorDetails || String(details.reason));
                } else {
                    notify("Error", "NoMatch");
                }
            },
            err => {
                const current = takeRecognizer();
                if (!current) return;
                current.close();
                notify("Error", String(err));
            });
    } catch (error) {
        takeRecognizer()?.close();
        throw error;
    }
}

export function bb_azure_close_recognizer() {
    takeRecognizer()?.close();
}

export async function bb_azure_start_continuous_recognition(obj, method, token, endpoint, recognitionLanguage) {
    const speechConfig = createSpeechConfig(token, endpoint);
    speechConfig.speechRecognitionLanguage = recognitionLanguage;

    const current = new SpeechSDK.SpeechRecognizer(speechConfig, SpeechSDK.AudioConfig.fromDefaultMicrophoneInput());
    recognizer = current;

    const session = { notifications: Promise.resolve(), closing: undefined, stopping: false };
    continuousRecognition = session;

    const notify = (status, text) => {
        session.notifications = session.notifications.then(() =>
            invokeCallback(obj, method, status, text, "Speech recognition"));
    };

    session.finish = () => {
        if (!recognizer) return session.closing;
        recognizer = undefined;
        session.closing = toPromise((resolve, reject) => current.close(resolve, reject))
            .catch(error => notify("Error", String(error)))
            .then(() => notify("Closed", null));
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

export async function bb_azure_stop_continuous_recognition() {
    const current = recognizer;
    const session = continuousRecognition;
    if (!session) return;

    session.stopping = true;
    try {
        if (current) {
            await toPromise((resolve, reject) => current.stopContinuousRecognitionAsync(resolve, reject));
        }
    } finally {
        await session.finish();
        await session.notifications;
        continuousRecognition = undefined;
    }
}

export function bb_azure_update_recognizer_token(token) {
    if (recognizer) recognizer.authorizationToken = token;
}

export function bb_azure_speech_synthesizerOnce(obj, method, token, endpoint, synthesizerLanguage, voiceName, inputText) {
    const speechConfig = createSpeechConfig(token, endpoint);
    speechConfig.speechSynthesisLanguage = synthesizerLanguage;
    speechConfig.speechSynthesisVoiceName = voiceName;

    const player = new SpeechSDK.SpeakerAudioDestination();
    const session = { player, synthesizer: undefined, synthesisCompleted: false, audioEnded: false };
    const notify = (status, error) => invokeCallback(obj, method, status, error, "Speech synthesis");
    const abort = error => {
        synthesisSession = undefined;
        session.synthesizer?.close();
        session.synthesizer = undefined;
        player.pause();
        if (error !== undefined) {
            notify("Error", redactToken(error, token));
        }
    };
    const finish = () => {
        if (session.synthesisCompleted && session.audioEnded && synthesisSession) {
            synthesisSession = undefined;
            notify("Finished", null);
        }
    };

    player.onAudioEnd = () => {
        if (!synthesisSession) return;
        session.audioEnded = true;
        finish();
    };

    try {
        session.synthesizer = new SpeechSDK.SpeechSynthesizer(speechConfig, SpeechSDK.AudioConfig.fromSpeakerOutput(player));
        synthesisSession = session;
        session.synthesizer.speakTextAsync(
            inputText,
            result => {
                if (!synthesisSession) return;
                session.synthesizer.close();
                session.synthesizer = undefined;

                if (result.reason === SpeechSDK.ResultReason.SynthesizingAudioCompleted) {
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
            err => {
                if (!synthesisSession) return;
                abort(err);
            });
    } catch (error) {
        abort();
        throw error;
    }
}

export function bb_azure_close_synthesizer() {
    const session = synthesisSession;
    if (!session) return;

    synthesisSession = undefined;
    session.synthesizer?.close();
    session.player.pause();
}
