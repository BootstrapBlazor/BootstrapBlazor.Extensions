class BaiduPcmProcessor extends AudioWorkletProcessor {
    constructor() {
        super();
        // 160 ms of mono, signed 16-bit little-endian PCM at 16 kHz.
        this.frame = new DataView(new ArrayBuffer(5120));
        this.offset = 0;
    }

    process(inputs) {
        const samples = inputs[0][0];
        if (!samples) return true;
        for (const sample of samples) {
            const value = Math.max(-1, Math.min(1, sample));
            this.frame.setInt16(this.offset, value < 0 ? value * 32768 : value * 32767, true);
            this.offset += 2;
            if (this.offset === this.frame.byteLength) {
                const buffer = this.frame.buffer;
                this.port.postMessage(new Uint8Array(buffer), [buffer]);
                this.frame = new DataView(new ArrayBuffer(5120));
                this.offset = 0;
            }
        }
        return true;
    }
}

registerProcessor("baidu-pcm", BaiduPcmProcessor);
