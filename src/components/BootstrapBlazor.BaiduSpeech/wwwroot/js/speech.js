export function createRecorder() {
    const frames = [];
    let stream, context, processor, pending, failure;
    let stopped = false;

    const stop = async () => {
        if (stopped) return;
        stopped = true;
        stream?.getTracks().forEach(track => track.stop());
        processor?.disconnect();
        processor?.port.close();
        pending?.reject(failure ?? new Error("Recording stopped."));
        pending = undefined;
        if (context && context.state !== "closed") await context.close();
    };

    const fail = message => {
        failure = new Error(message);
        stop().catch(error => console.error("Unable to close the microphone.", error));
    };

    return {
        async start() {
            if (!navigator.mediaDevices?.getUserMedia) throw new Error("Microphone access requires a secure context.");
            const input = await navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1 } });
            if (stopped) {
                input.getTracks().forEach(track => track.stop());
                return;
            }
            stream = input;
            stream.getAudioTracks()[0].onended = () => fail("Microphone disconnected.");
            context = new AudioContext({ sampleRate: 16000 });
            await context.audioWorklet.addModule(new URL("./pcm.js", import.meta.url));
            if (stopped) throw failure ?? new Error("Recording stopped.");
            processor = new AudioWorkletNode(context, "baidu-pcm", { channelCount: 1, channelCountMode: "explicit" });
            processor.onprocessorerror = () => fail("Microphone processing failed.");
            processor.port.onmessage = ({ data }) => {
                if (stopped) return;
                if (pending) {
                    pending.resolve(data);
                    pending = undefined;
                } else if (frames.length < 32) {
                    frames.push(data);
                } else {
                    fail("Audio upload is too slow.");
                }
            };
            context.createMediaStreamSource(stream).connect(processor).connect(context.destination);
            await context.resume();
        },
        async read(drain) {
            if (failure) throw failure;
            if (drain) {
                await stop();
                return frames.shift() ?? null;
            }
            if (stopped) throw new Error("Recording stopped.");
            if (frames.length) return frames.shift();
            return new Promise((resolve, reject) => { pending = { resolve, reject }; });
        },
        stop
    };
}

export function createPlayer() {
    const audio = new Audio();
    let url, finish;

    const stop = () => {
        audio.onended = audio.onerror = null;
        audio.pause();
        if (url) URL.revokeObjectURL(url);
        url = undefined;
        finish?.();
        finish = undefined;
    };

    return {
        async play(data) {
            url = URL.createObjectURL(new Blob([data], { type: "audio/mpeg" }));
            try {
                await new Promise((resolve, reject) => {
                    finish = resolve;
                    audio.onended = () => resolve();
                    audio.onerror = () => reject(new Error(audio.error?.message || "Audio playback failed."));
                    audio.src = url;
                    audio.play().catch(reject);
                });
            } finally {
                stop();
            }
        },
        stop
    };
}
