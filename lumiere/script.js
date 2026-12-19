(function () {
    const canvas = document.getElementById('vhs-noise');
    const ctx = canvas.getContext('2d');

    const SCALE = 2;
    let width = 0;
    let height = 0;
    let imageData = null;
    let buffer32 = null;

    function resizeCanvas() {
        width = Math.max(1, Math.floor(window.innerWidth / SCALE));
        height = Math.max(1, Math.floor(window.innerHeight / SCALE));
        canvas.width = width;
        canvas.height = height;
        imageData = ctx.createImageData(width, height);
        buffer32 = new Uint32Array(imageData.data.buffer);
    }
    
    function renderStatic() {
        const len=buffer32.length;
        for (let i = 0; i < len; i++) {
            const rand = Math.random();
            if (rand < 0.72) {
                const v = (rand * 55) | 0;
                buffer32[i] = (255 << 24) | (v << 16) | (v << 8) | v;
            } else {
                const v = (140 + Math.random() * 115) | 0;
                buffer32[i] = (255 << 24) | (v << 16) | (v << 8) | v;
            }
        }
        ctx.putImageData(imageData, 0, 0);
    }

    let lastTime = 0;
    const fps = 24;

    function animate(timestamp) {
        if (timestamp - lastTime >= fps) {
            renderStatic();
            lastTime = timestamp;
        }
        requestAnimationFrame(animate);
    }

    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('load', () => {
        resizeCanvas();
        renderStatic();
        requestAnimationFrame(animate);
    });
}())