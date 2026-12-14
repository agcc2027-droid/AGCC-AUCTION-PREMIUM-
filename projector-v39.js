(function(){var modules={},cache={};function require(n){n=n.replace(/^\.\//,"").replace(/\.js.*$/,"");if(cache[n])return cache[n].exports;var m=cache[n]={exports:{}};modules[n](m,m.exports,require);return m.exports;}
modules["config"]=function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.config = void 0;
exports.config = { apiKey: 'AIzaSyAg-rkNLBJnSbG36uJoPu2XyCg_vwlanHs', authDomain: 'agcc-auction-database.firebaseapp.com', databaseURL: 'https://agcc-auction-database-default-rtdb.firebaseio.com', projectId: 'agcc-auction-database', appId: '1:833221986294:web:f9d446048a607fd28d29d7' };

};
modules["sound"]=function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.unlockSound = unlockSound;
exports.playSound = playSound;
let ctx;
function unlockSound() { try {
    ctx || (ctx = new (window.AudioContext || window.webkitAudioContext)());
    if (ctx.state === 'suspended')
        ctx.resume().catch(() => { });
}
catch (_a) { } }
function playSound(type, s = {}) { var _a, _b; if (s.sound === false)
    return; let v = (type === 'milestone' ? ((_a = s.milestoneVolume) !== null && _a !== void 0 ? _a : 80) : ((_b = s.volume) !== null && _b !== void 0 ? _b : 80)) / 100; if (!v)
    return; unlockSound(); if (['sold', 'unsold'].includes(type) && s.voice !== false) {
    let a = new Audio(new URL('assets/sounds/' + type + '.mp3', document.baseURI));
    a.volume = v;
    a.play().catch(() => { });
} if (!ctx)
    return; let now = ctx.currentTime; function tone(f, t, d, g = .12) { let o = ctx.createOscillator(), a = ctx.createGain(); o.frequency.value = f; a.gain.setValueAtTime(g * v, now + t); a.gain.exponentialRampToValueAtTime(.001, now + t + d); o.connect(a).connect(ctx.destination); o.start(now + t); o.stop(now + t + d); } if (type === 'milestone') {
    let b = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) {
        let t = i / ctx.sampleRate;
        d[i] = (Math.random() * 2 - 1) * Math.exp(-((t * 7) % 1) * 12) * (1 - t / 3);
    }
    let a = ctx.createBufferSource(), g = ctx.createGain();
    a.buffer = b;
    g.gain.value = .55 * v;
    a.connect(g).connect(ctx.destination);
    a.start();
} if (type === 'bid' && s.bidSound !== false)
    tone(880, 0, .12); if (type === 'entry' && s.entrySound !== false)
    [220, 330, 440, 660].forEach((f, i) => tone(f, i * .18, .45)); if (type === 'sold' && s.celebrate !== false) {
    [523, 659, 784, 1047].forEach((f, i) => tone(f, .5 + i * .16, .7));
    let b = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++)
        d[i] = (Math.random() * 2 - 1) * (.2 + .8 * Math.pow(Math.sin(i / ctx.sampleRate * 47), 8)) * (1 - i / d.length);
    let src = ctx.createBufferSource(), g = ctx.createGain(), filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1300;
    src.buffer = b;
    g.gain.value = .22 * v;
    src.connect(filter).connect(g).connect(ctx.destination);
    src.start(now + .4);
} if (type === 'unsold')
    tone(220, .4, .35); if (type === 'welcome' || type === 'break')
    [330, 440, 550].forEach((f, i) => tone(f, i * .3, .7)); }

};
modules["entry-v31"]=function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.entryKeys = void 0;
exports.entryConfig = entryConfig;
exports.chooseEntry = chooseEntry;
exports.stopEntryMusic = stopEntryMusic;
exports.retryEntryMusic = retryEntryMusic;
exports.entryMusic = entryMusic;
exports.renderEntry = renderEntry;
exports.goldenEntry30 = goldenEntry30;
exports.photo35 = photo35;
exports.entryKeys = ['normal', 'holo', 'thunder', 'fire', 'scanner', 'portal', 'royal', 'stadium', 'glass', 'cyber', 'bullet'];
function entryConfig(s, k) { var _a; return Object.assign({ music: 'default', url: '', volume: 80, duration: k === 'normal' ? s.duration || 8 : 7, shake: true, fade: true }, (_a = s.entryProfiles31) === null || _a === void 0 ? void 0 : _a[k]); }
function chooseEntry(s, e, projector) { let k = s[projector ? 'entryWebEffect31' : 'entryObsEffect31']; return exports.entryKeys.includes(k) ? k : (e === null || e === void 0 ? void 0 : e.effect31) || s.entryEffect30 || 'normal'; }
let audio, timeout, fadeTimer, notify, deadline = 0;
function stopEntryMusic() { clearTimeout(timeout); clearInterval(fadeTimer); if (audio) {
    audio.pause();
    audio = null;
} deadline = 0; notify = null; }
function retryEntryMusic() { if (!audio || Date.now() >= deadline || !audio.paused)
    return; const a = audio; a.play().then(() => { if (audio === a)
    notify === null || notify === void 0 ? void 0 : notify('Playing'); }).catch(e => { if (audio === a)
    notify === null || notify === void 0 ? void 0 : notify(e.name === 'NotAllowedError' ? 'Tap sound to enable audio' : 'Audio failed: ' + e.name); }); }
function entryMusic(c, fallback, status) { stopEntryMusic(); if (c.music === 'off')
    return; if (c.music !== 'custom') {
    fallback === null || fallback === void 0 ? void 0 : fallback();
    return;
} try {
    let u = new URL(c.url, location.href);
    if (u.protocol !== 'https:')
        throw Error('HTTPS required');
    let a = audio = new Audio(u.href);
    notify = status;
    deadline = Date.now() + c.duration * 1000;
    a.volume = Math.max(0, Math.min(1, c.volume / 100));
    a.onerror = () => { if (audio === a)
        notify === null || notify === void 0 ? void 0 : notify('Audio URL unavailable or unsupported'); };
    retryEntryMusic();
    timeout = setTimeout(stopEntryMusic, c.duration * 1000);
    if (c.fade)
        fadeTimer = setInterval(() => { if (audio === a)
            a.volume = Math.max(0, Math.min(1, c.volume / 100 * Math.min(1, (deadline - Date.now()) / 1000))); }, 50);
}
catch (e) {
    status === null || status === void 0 ? void 0 : status('Invalid audio URL');
} }
function renderEntry(f, p, k, c) { if (k === 'bullet' || k === 'fire')
    return cinematic36(f, p, c, k); const canvas = document.createElement('canvas'); canvas.width = 1280; canvas.height = 720; canvas.style.cssText = 'width:100%;height:100%;object-fit:contain;display:block'; f.replaceChildren(canvas); let x = canvas.getContext('2d'), img = new Image(); try {
    let u = new URL(p.photo);
    if (u.protocol === 'https:')
        img.src = u.href;
}
catch (_a) { } let start = performance.now(), color = { thunder: '#79baff', fire: '#ff7028', scanner: '#39ffbc', portal: '#a77aff', royal: '#ffd36b', stadium: '#e4f3ff', glass: '#a6edff', cyber: '#ff39c9', holo: '#ffd36b', normal: '#ffd36b' }[k] || '#ffd36b'; function frame(now) { if (!canvas.isConnected || f.hidden)
    return; let t = Math.min(1, (now - start) / (c.duration * 1000)), r = Math.min(1, Math.max(0, (t - .18) * 2.5)); x.fillStyle = '#050a10'; x.fillRect(0, 0, 1280, 720); let g = x.createRadialGradient(640, 330, 0, 640, 330, 650); g.addColorStop(0, color + '55'); g.addColorStop(1, '#050a10'); x.fillStyle = g; x.fillRect(0, 0, 1280, 720); x.save(); if (c.shake && t > .4 && t < .46)
    x.translate(Math.sin(t * 1500) * 8, Math.cos(t * 1200) * 5); x.strokeStyle = color; x.fillStyle = color; x.shadowColor = color; x.shadowBlur = 15; for (let i = 0; i < 90; i++) {
    let a = i * 2.399, rad = 70 + (i * 37 % 300), v = (i * .137 + t * 2) % 1;
    switch (k) {
        case 'thunder':
            if (i < 12) {
                x.beginPath();
                x.moveTo(i * 116, 0);
                for (let j = 1; j < 9; j++)
                    x.lineTo(i * 116 + (640 - i * 116) * j / 9 + Math.sin(j * 18 + i + t * 80) * 45, j * 43);
                x.stroke();
            }
            break;
        case 'fire':
            x.globalAlpha = 1 - v;
            x.beginPath();
            x.arc(640 + Math.sin(a) * rad * (.5 + v), 620 - v * 520, 5 + v * 19, 0, 7);
            x.fill();
            break;
        case 'scanner':
            x.globalAlpha = .3;
            x.fillRect(250, 80 + i * 5, 780, 1);
            x.globalAlpha = 1;
            x.fillRect(250, 80 + (t * 900) % 500, 780, 5);
            break;
        case 'portal':
        case 'royal':
            if (i < 9) {
                x.beginPath();
                x.ellipse(640, 320, 120 + i * 28, 100 + i * 25, t * 3 + i * .3, 0, Math.PI * (1.2 + v));
                x.stroke();
            }
            break;
        case 'stadium':
            if (i < 8) {
                x.beginPath();
                x.moveTo(i * 180, 0);
                x.lineTo(640 + Math.sin(t * 4 + i) * 200, 600);
                x.lineWidth = 12;
                x.globalAlpha = .25;
                x.stroke();
            }
            break;
        case 'glass':
            x.beginPath();
            let d = rad * (1 + t * 3);
            x.moveTo(640 + Math.cos(a) * d, 320 + Math.sin(a) * d);
            x.lineTo(650 + Math.cos(a + .1) * d, 350 + Math.sin(a + .1) * d);
            x.lineTo(670 + Math.cos(a) * d, 300 + Math.sin(a) * d);
            x.closePath();
            x.globalAlpha = 1 - t;
            x.stroke();
            break;
        case 'cyber':
            x.globalAlpha = .5;
            x.fillRect((i * 173 + t * 900) % 1280, i * 37 % 720, 30 + i % 8 * 20, 3);
            break;
        default:
            x.globalAlpha = .7;
            x.fillRect(640 + Math.cos(a) * rad * (1 - r), 650 - v * 600, 3, 12);
    }
} x.globalAlpha = r; x.shadowBlur = 0; if (img.complete && img.naturalWidth) {
    let scale = Math.min(540 / img.naturalWidth, 480 / img.naturalHeight);
    let w = img.naturalWidth * scale, h = img.naturalHeight * scale;
    photo35(x, img, 640 - w / 2, 60 + (480 - h) / 2, w, h, c.bottom);
}
else {
    x.fillStyle = color;
    x.font = 'bold 120px system-ui';
    x.textAlign = 'center';
    x.fillText((p.name || 'P').slice(0, 2).toUpperCase(), 640, 330);
} x.globalAlpha = Math.max(0, Math.min(1, (t - .78) * 5)); x.textAlign = 'center'; x.fillStyle = color; x.font = 'bold 24px system-ui'; x.fillText('AGCC 2027 • AUCTION', 640, 580); x.fillStyle = 'white'; x.font = 'bold 48px system-ui'; x.fillText((p.name || 'PLAYER').toUpperCase(), 640, 640, 1150); x.font = '24px system-ui'; x.fillText([p.role || p.category, p.village].filter(Boolean).join(' • ').toUpperCase(), 640, 680, 1150); x.restore(); if (t < 1)
    requestAnimationFrame(frame); } requestAnimationFrame(frame); }
function goldenEntry30(f, p, eventId, cfg = { duration: 7, shake: true }) {
    const c = document.createElement('canvas'), x = c.getContext('2d'), W = 1280, H = 720;
    c.width = W;
    c.height = H;
    c.style.cssText = 'width:100%;height:100%;object-fit:contain;display:block';
    const $ = id => ({ value: id === 'name' ? String(p.name || '') : String([p.role || p.category, p.village].filter(Boolean).join(' • ')), checked: false });
    let img = new Image(), pts = [], start = 0, raf = 0, ready = false;
    const tmp = document.createElement('canvas');
    tmp.width = W;
    tmp.height = H;
    const g = tmp.getContext('2d', { willReadFrequently: true });
    let seed = 1;
    function rnd() { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }
    function build() { g.clearRect(0, 0, W, H); let s = Math.min(650 / img.width, 510 / img.height), w = img.width * s, h = img.height * s; g.drawImage(img, (W - w) / 2, 55 + (510 - h) / 2, w, h); let d = g.getImageData(0, 0, W, H).data; pts = []; seed = 42; for (let yy = 50; yy < 570; yy += 4)
        for (let xx = 300; xx < 980; xx += 4) {
            let i = (yy * W + xx) * 4, l = (d[i] * .299 + d[i + 1] * .587 + d[i + 2] * .114) / 255;
            if (d[i + 3] > 80 && l > .09 && rnd() < .35 + l * .65)
                pts.push({ x: xx, y: yy, l, sx: W * rnd(), sy: 720 + rnd() * 260, r: rnd(), a: rnd() * 6.28 });
        } ready = true; f.replaceChildren(c); run(false); }
    function clamp(v) { return Math.max(0, Math.min(1, v)); }
    function ease(v) { return 1 - Math.pow(1 - clamp(v), 3); }
    function draw(t) { x.fillStyle = '#030504'; x.fillRect(0, 0, W, H); let glow = x.createRadialGradient(640, 350, 0, 640, 350, 490); glow.addColorStop(0, '#17332a'); glow.addColorStop(1, '#030504'); x.fillStyle = glow; x.fillRect(0, 0, W, H); x.save(); if (f.dataset.shake31 !== 'false' && t > 4.5 && t < 4.8)
        x.translate(Math.sin(t * 180) * 5, Math.cos(t * 130) * 3); x.globalCompositeOperation = 'lighter'; for (let j = 0; j < 150; j++) {
        let a = j * 2.399, px = 640 + Math.sin(a) * 610, py = 680 - ((j * 37 + t * 55) % 190);
        x.fillStyle = `rgba(238,201,132,${.15 + .3 * Math.sin(a + t) ** 2})`;
        x.fillRect(px, py, 2, 2);
    } for (const p of pts) {
        let k = ease((t - .3 - p.r * 1.8) / 2.5), px = p.sx + (p.x - p.sx) * k, py = p.sy + (p.y - p.sy) * k;
        let flick = .65 + .35 * Math.sin(t * 9 + p.a);
        let alpha = (.25 + .75 * p.l) * flick * clamp(t * 2) * (1 - clamp((t - 4.5) / 1.2));
        x.fillStyle = `rgba(255,${Math.round(180 + 65 * p.l)},${Math.round(105 + 145 * p.l)},${alpha})`;
        let len = (1 - k) * 32 + 2 + (t < 4.5 ? Math.max(0, Math.sin(p.a + t * 4)) * 13 : 0);
        x.fillRect(px, py, 1.7, len);
    } x.globalCompositeOperation = 'source-over'; if (t > 4.5) {
        x.globalAlpha = ease((t - 4.5) / 1.2);
        photo35(x, tmp, 0, 0, W, H, cfg.bottom, 55 + (510 - img.height * Math.min(650 / img.width, 510 / img.height)) / 2 + img.height * Math.min(650 / img.width, 510 / img.height));
        x.globalAlpha = 1;
    } if (t > 2 && t < 4.6) {
        let y = 570 - (t - 2) / 2.6 * 520;
        let scan = x.createLinearGradient(0, y - 20, 0, y + 20);
        scan.addColorStop(0, 'transparent');
        scan.addColorStop(.5, 'rgba(255,220,145,.28)');
        scan.addColorStop(1, 'transparent');
        x.fillStyle = scan;
        x.fillRect(310, y - 20, 660, 40);
    } x.globalAlpha = ease((t - 5.9) / .8); x.textAlign = 'center'; x.fillStyle = '#e9c77d'; x.font = 'bold 23px system-ui'; x.fillText('AGCC 2027  •  AUCTION', 640, 600); x.fillStyle = '#fff'; x.font = 'bold 48px system-ui'; x.fillText($('name').value.toUpperCase(), 640, 655, 1150); x.font = '22px system-ui'; x.fillStyle = '#a8d9c4'; x.fillText($('role').value.toUpperCase(), 640, 690, 1100); x.restore(); if (t > 4.5 && t < 4.75) {
        x.fillStyle = `rgba(255,230,180,${.28 * (1 - (t - 4.5) / .25)})`;
        x.fillRect(0, 0, W, H);
    } }
    function run(audio = true) { if (!ready)
        return; cancelAnimationFrame(raf); start = performance.now(); if (audio && $('sound').checked) {
        try {
            let ac = new AudioContext(), o = ac.createOscillator(), v = ac.createGain();
            o.type = 'sine';
            o.frequency.setValueAtTime(95, ac.currentTime);
            o.frequency.exponentialRampToValueAtTime(35, ac.currentTime + 1.8);
            v.gain.setValueAtTime(.25, ac.currentTime);
            v.gain.exponentialRampToValueAtTime(.001, ac.currentTime + 2);
            o.connect(v).connect(ac.destination);
            o.start();
            o.stop(ac.currentTime + 2);
            o.onended = () => ac.close();
        }
        catch (e) { }
    } function frame(now) { if (!c.isConnected || f.hidden)
        return; let t = Math.min(7, (now - start) / 1000 * 7 / cfg.duration); draw(t); if (t < 7 && c.isConnected && !f.hidden)
        raf = requestAnimationFrame(frame); } raf = requestAnimationFrame(frame); }
    if (!p.photo)
        return;
    try {
        const u = new URL(p.photo);
        if (u.protocol !== 'https:')
            return;
        img.crossOrigin = 'anonymous';
        img.onload = () => { if (f.hidden || f.dataset.entry30 !== eventId)
            return; try {
            build();
        }
        catch (e) {
            console.warn('Entry photo fallback', e);
        } };
        img.src = u.href;
    }
    catch (e) { }
}
const photoCache36 = new WeakMap();
function photo35(x, img, a, b, w, h, style = 'particles', edge = b + h) {
    if (style === 'original') {
        x.drawImage(img, a, b, w, h);
        return;
    }
    let key = [w, h, style, edge - b].join(':');
    let cache = photoCache36.get(img);
    if (!cache || cache.key !== key) {
        let z = document.createElement('canvas');
        z.width = Math.ceil(w);
        z.height = Math.ceil(h);
        let g = z.getContext('2d');
        g.drawImage(img, 0, 0, w, h);
        let left = 0, right = w, bot = edge - b;
        try {
            let d = g.getImageData(0, 0, z.width, z.height).data;
            let found = false;
            for (let y = z.height - 1; y >= 0 && !found; y--)
                for (let j = 0; j < z.width; j++)
                    if (d[(y * z.width + j) * 4 + 3] > 90) {
                        bot = y + 1;
                        found = true;
                        break;
                    }
            left = z.width;
            right = 0;
            for (let y = Math.max(0, Math.floor(bot - 30)); y < bot; y++)
                for (let j = 0; j < z.width; j++)
                    if (d[(y * z.width + j) * 4 + 3] > 90) {
                        left = Math.min(left, j);
                        right = Math.max(right, j);
                    }
            if (right <= left) {
                left = 0;
                right = w;
            }
        }
        catch (_a) { }
        let depth = Math.max(8, Math.min(65, h * .15));
        g.globalCompositeOperation = 'destination-in';
        let fade = g.createLinearGradient(0, Math.max(0, bot - depth), 0, bot);
        fade.addColorStop(0, 'white');
        fade.addColorStop(1, 'transparent');
        g.fillStyle = fade;
        g.fillRect(0, 0, w, h);
        cache = { key, z, bot, left, right };
        if (img.tagName !== 'CANVAS' || img.width === 1280)
            photoCache36.set(img, cache);
    }
    x.drawImage(cache.z, a, b);
    if (style === 'fade')
        return;
    let cx = a + (cache.left + cache.right) / 2, cy = b + cache.bot - 8, rad = Math.max(12, (cache.right - cache.left) / 2);
    x.save();
    x.translate(cx, cy);
    x.scale(1, .22);
    let glow = x.createRadialGradient(0, 0, 0, 0, 0, rad);
    glow.addColorStop(0, style === 'fire' ? '#ff8a4277' : '#e6ba6055');
    glow.addColorStop(1, 'transparent');
    x.fillStyle = glow;
    x.beginPath();
    x.arc(0, 0, rad, 0, Math.PI * 2);
    x.fill();
    x.restore();
    x.save();
    if (style === 'ring') {
        x.strokeStyle = '#e9c777';
        for (let i = 0; i < 3; i++) {
            x.beginPath();
            x.ellipse(cx, cy + i * 3, Math.max(2, rad - i * 8), Math.max(2, rad * .08), 0, 0, 7);
            x.stroke();
        }
    }
    else if (style === 'particles') {
        x.fillStyle = '#efcb78';
        for (let i = 0; i < 65; i++) {
            let v = Math.sin(i * 73.1);
            x.globalAlpha = .2 + .5 * Math.abs(v);
            x.fillRect(cx + Math.sin(i * 2.4) * rad * .9, cy + v * rad * .12, 1 + i % 2, 2);
        }
    }
    x.restore();
}
function cinematic36(f, p, c, k) { const cv = document.createElement('canvas'); cv.width = 1280; cv.height = 720; cv.style.cssText = 'width:100%;height:100%;object-fit:contain;display:block'; f.replaceChildren(cv); const x = cv.getContext('2d'), raw = new Image(), im = new Image(); let rect = [390, 55, 500, 510], dots = [], start = performance.now(); function size(i) { let q = Math.min(650 / i.width, 510 / i.height); return [640 - i.width * q / 2, 55 + (510 - i.height * q) / 2, i.width * q, i.height * q]; } raw.onload = () => rect = size(raw); im.crossOrigin = 'anonymous'; im.onload = () => { let z = document.createElement('canvas'); z.width = 1280; z.height = 720; let g = z.getContext('2d'); g.drawImage(im, ...size(im)); try {
    let d = g.getImageData(0, 0, 1280, 720).data;
    for (let y = 4; y < 716; y += 4)
        for (let a = 4; a < 1276; a += 4) {
            let i = (y * 1280 + a) * 4 + 3;
            if (d[i] > 100 && (d[i - 16] < 80 || d[i + 16] < 80 || d[i - 20480] < 80 || d[i + 20480] < 80))
                dots.push([a, y]);
        }
}
catch (_a) { } }; if (p.photo) {
    raw.src = p.photo;
    im.src = p.photo;
} function frame(n) { if (!cv.isConnected || f.hidden)
    return; let t = Math.min(1, (n - start) / (Math.max(1, c.duration || 9) * 1000)), fade = Math.max(0, Math.min(1, (.79 - t) / .16)); x.fillStyle = '#050b09'; x.fillRect(0, 0, 1280, 720); x.save(); if (c.shake && t > .62 && t < .69)
    x.translate(Math.sin(t * 1900) * 7, Math.cos(t * 1300) * 4); if (k === 'bullet') {
    let points = dots.length ? dots : Array.from({ length: 180 }, (_, i) => [640 + Math.sin(i / 180 * 6.283) * 190, 300 + Math.cos(i / 180 * 6.283) * 235]);
    let count = Math.floor(points.length * Math.min(1, t / .62));
    x.globalAlpha = fade;
    x.fillStyle = '#ffd584';
    for (let i = 0; i < count; i++) {
        let [a, b] = points[i];
        x.fillRect(a, b, 2, 2);
    }
    if (t < .62)
        for (let j = 0; j < 7; j++) {
            let v = (t * 20 + j * .137) % 1, idx = Math.min(points.length - 1, Math.floor((t * 1.6 + j * .015) * points.length)), [a, b] = points[idx], dx = (j % 2 ? 1 : -1) * 650, dy = -180;
            let px = a + dx * (1 - v), py = b + dy * (1 - v);
            x.strokeStyle = '#ffcf80';
            x.lineWidth = 2;
            x.beginPath();
            x.moveTo(px + dx * .12, py + dy * .12);
            x.lineTo(px, py);
            x.stroke();
            if (v > .82) {
                for (let h = 0; h < 9; h++) {
                    let ang = h * 2.399, dist = (v - .82) * 180;
                    x.fillRect(a + Math.cos(ang) * dist, b + Math.sin(ang) * dist, 2, 2);
                }
            }
        }
}
else {
    x.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 65; i++) {
        let v = (t * 3 + i * .137) % 1, px = 640 + Math.sin(i * 2.399 + t * 9) * 230 * (1 - v * .6), py = 550 - v * 440, rr = 18 + v * 55;
        let g = x.createRadialGradient(px, py, 0, px, py, rr);
        g.addColorStop(0, 'rgba(255,230,135,' + (.5 * fade * (1 - v)) + ')');
        g.addColorStop(.35, 'rgba(255,95,10,' + (.45 * fade * (1 - v)) + ')');
        g.addColorStop(1, 'transparent');
        x.fillStyle = g;
        x.beginPath();
        x.ellipse(px, py, rr * .55, rr * 1.5, Math.sin(i) * .2, 0, 7);
        x.fill();
    }
    x.globalCompositeOperation = 'source-over';
} x.globalAlpha = Math.max(0, Math.min(1, (t - .60) / .16)); if (raw.naturalWidth)
    photo35(x, raw, ...rect, c.bottom); x.globalAlpha = Math.max(0, Math.min(1, (t - .81) / .15)); x.textAlign = 'center'; x.fillStyle = '#eac575'; x.font = 'bold 24px system-ui'; x.fillText('AGCC 2027', 640, 600); x.fillStyle = 'white'; x.font = 'bold 48px system-ui'; x.fillText(p.name || '', 640, 655, 1150); x.font = '24px system-ui'; x.fillText(p.role || p.title || '', 640, 690, 1150); x.restore(); if (t < 1)
    requestAnimationFrame(frame); } requestAnimationFrame(frame); }

};
modules["wel-v33"]=function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.labels = void 0;
exports.stopWel = stopWel;
exports.showWel = showWel;
const entry_v31_js_v_36_1 = require("./entry-v31.js?v=36");
exports.labels = ['Normal Entry', 'Golden Hologram', 'Thunder Strike', 'Fire Explosion', 'Digital Scanner', '3D Energy Portal', 'Royal Gold Entry', 'Stadium Superstar', 'Glass Shatter', 'Neon Cyber Entry', 'Bullet Impact Hologram'];
let timer, signature = '', host, seq = 0;
function stopWel() { clearTimeout(timer); if (host) {
    host.replaceChildren();
    host.style.padding = '';
    host = null;
    (0, entry_v31_js_v_36_1.stopEntryMusic)();
} signature = ''; }
function showWel(board, q, allowAudio, status, defaultSound) { let key = JSON.stringify(q); if (host === board && signature === key)
    return; stopWel(); host = board; signature = key; board.style.padding = '0'; let items = Object.values(q.items || {}), i = Math.min(q.index || 0, Math.max(0, items.length - 1)); function play() { var _a, _b, _c, _d, _e, _f; if (!items.length) {
    board.textContent = 'WEL-BREAK-ENTRY • Add an entry';
    return;
} let p = Object.assign({}, items[i]); if (q.common36)
    p.effect = q.effect36 || 'holo'; let c = { duration: p.duration || 7, shake: p.shake !== false, bottom: q.bottom36 || q.bottom, music: ((_a = q.music) !== null && _a !== void 0 ? _a : (_b = items.find(p => p.music)) === null || _b === void 0 ? void 0 : _b.music) ? 'custom' : 'default', url: (_e = (_c = q.music) !== null && _c !== void 0 ? _c : (_d = items.find(p => p.music)) === null || _d === void 0 ? void 0 : _d.music) !== null && _e !== void 0 ? _e : '', volume: 80, fade: true }; board.dataset.entry30 = 'wel' + (++seq); board.dataset.shake31 = String(c.shake); (0, entry_v31_js_v_36_1.renderEntry)(board, Object.assign(Object.assign({}, p), { role: p.title }), p.effect || 'holo', c); if (p.effect === 'holo' || !p.effect)
    (0, entry_v31_js_v_36_1.goldenEntry30)(board, Object.assign(Object.assign({}, p), { role: p.title }), board.dataset.entry30, c); if (allowAudio())
    (0, entry_v31_js_v_36_1.entryMusic)(c, defaultSound, status); if (q.paused || q.mode === 'manual')
    return; timer = setTimeout(() => { if (q.mode === 'random' && items.length > 1)
    i = (i + 1 + Math.floor(Math.random() * (items.length - 1))) % items.length;
else if (i + 1 < items.length)
    i++;
else if (q.loop !== false)
    i = 0;
else
    return; play(); }, 1000 * (c.duration + ((_f = p.hold) !== null && _f !== void 0 ? _f : 5))); } play(); }

};
modules["overview-v27"]=function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.setupOverview27 = setupOverview27;
exports.stopOverview27 = stopOverview27;
exports.renderOverview27 = renderOverview27;
const teamNames = ['Original Classic', 'Neon Hologram', 'IPL Professional', 'Royal Gold 3D', 'Colorful Sports Arena'];
const playerNames = ['Original Classic', '3D Hologram Player', 'IPL Player Profile', 'Premium Player ID Card', 'Colorful Player Showcase'];
function setupOverview27({ get, save, ready }) { const $ = id => document.getElementById(id); const d = $('overviewDialog27'); $('overviewOpen27').onclick = () => { var _a; if (!ready())
    return alert('Open tournament first'); const cfg = ((_a = get().settings) === null || _a === void 0 ? void 0 : _a.overview27) || {}; $('navmenu').hidden = true; $('menubutton').setAttribute('aria-expanded', 'false'); $('overviewFields27').innerHTML = ['projector', 'obs'].map(k => { const a = cfg[k] || {}; return `<fieldset data-output="${k}"><legend>${k === 'obs' ? 'OBS Overlay · Transparent' : 'Live Web View · Full Screen'}</legend>${[['teams', teamNames], ['players', playerNames]].map(([key, names]) => `<label>${key === 'teams' ? 'Team' : 'Player'} Overview<select data-key="${key}">${names.map((n, i) => `<option value="${i}" ${Number(a[key] || 0) === i ? 'selected' : ''}>${n}</option>`).join('')}</select></label>`).join('')}<label>Player filter<select data-key="filter">${['all', 'sold', 'unsold', 'pending', 'team'].map(x => `<option ${a.filter === x ? 'selected' : ''}>${x}</option>`).join('')}</select></label><label>Team<select data-key="team"></select></label><label>Page rotation seconds<input type="number" data-key="interval" min="3" max="60" value="${Math.max(3, Math.min(60, +a.interval || 8))}"></label><label><input type="checkbox" data-key="auto" ${a.auto !== false ? 'checked' : ''}> Auto rotation</label><label>Manual page (1 onwards)<input type="number" data-key="page" min="1" value="${Math.max(1, Math.floor(+a.page || 1))}"></label></fieldset>`; }).join(''); d.querySelectorAll('[data-output]').forEach(f => { var _a, _b; const select = f.querySelector('[data-key=team]'); for (const [id, t] of Object.entries(get().teams || {}))
    select.add(new Option(t.name, id)); select.value = ((_a = cfg[f.dataset.output]) === null || _a === void 0 ? void 0 : _a.team) || ((_b = select.options[0]) === null || _b === void 0 ? void 0 : _b.value) || ''; }); d.showModal(); }; $('overviewClose27').onclick = () => d.close(); $('overviewSave27').onclick = async () => { const cfg = {}; d.querySelectorAll('[data-output]').forEach(f => { const a = {}; f.querySelectorAll('[data-key]').forEach(x => a[x.dataset.key] = x.type === 'checkbox' ? x.checked : x.type === 'number' ? Math.max(1, Math.floor(+x.value || 1)) : x.value); a.interval = Math.max(3, Math.min(60, a.interval)); cfg[f.dataset.output] = a; }); if (await save(s => { s.settings.overview27 = cfg; }))
    d.close(); }; }
let active = null;
function stopOverview27(board) { if (active) {
    clearInterval(active.timer);
    active = null;
} if (board) {
    board.classList.remove('overview27', 'overviewObs27');
    delete board.dataset.overview27;
} }
function renderOverview27(board, o, screen, projector, helpers) { var _a, _b; const a = ((_b = (_a = o.settings) === null || _a === void 0 ? void 0 : _a.overview27) === null || _b === void 0 ? void 0 : _b[projector ? 'projector' : 'obs']) || {}, theme = Math.max(0, Math.min(4, Number(a[screen]) || 0)); if (!['teams', 'players'].includes(screen)) {
    stopOverview27(board);
    return false;
} if (theme === 0) {
    stopOverview27(board);
    return false;
} const key = JSON.stringify([screen, projector, a]); if ((active === null || active === void 0 ? void 0 : active.key) !== key) {
    stopOverview27(board);
    active = { key, tick: Math.max(0, (+a.page || 1) - 1), o, board, screen, projector, a, theme, helpers };
    if (a.auto !== false)
        active.timer = setInterval(() => { if (active) {
            active.tick++;
            paint(active);
        } }, 1000 * Math.max(3, Math.min(60, +a.interval || 8)));
} active.o = o; paint(active); return true; }
function paint(x) { const { board, o, screen, projector, a, theme, helpers: { esc, pic, money } } = x; const teams = Object.values(o.teams || {}); let rows = screen === 'teams' ? teams : Object.values(o.roster || {}).filter(p => !a.filter || a.filter === 'all' || (a.filter === 'team' ? p.teamId === a.team : p.status === a.filter)); const size = screen === 'teams' ? (projector ? 8 : 4) : (projector ? 8 : 4), pages = Math.max(1, Math.ceil(rows.length / size)), page = x.tick % pages; const data = rows.slice(page * size, (page + 1) * size); board.classList.add('overview27'); board.classList.toggle('overviewObs27', !projector); board.dataset.overview27 = String(theme); const html = `<div class="ovHead27">${screen === 'teams' ? 'TEAM OVERVIEW' : 'PLAYER OVERVIEW'} <small>${page + 1} / ${pages}</small></div><div class="ovGrid27 ${screen === 'players' ? 'ovPlayers27' : ''}">${data.map((p, i) => { const t = screen === 'teams' ? p : teams.find(t => t.id === p.teamId); const color = /^#[0-9a-f]{6}$/i.test((t === null || t === void 0 ? void 0 : t.color) || '') ? t.color : ['#7958df', '#087fc5', '#d83778', '#118c83'][i % 4]; return `<section class="ovCard27" style="--team27:${color}"><div class="ovPhoto27">${pic(screen === 'teams' ? p.logo : p.photo) || '<span>●</span>'}</div><h2>${esc(p.name)}</h2>${screen === 'teams' ? `<div>PLAYERS ${esc(p.count)}/${esc(p.limit)}</div><div>SPENT ${money(Math.max(0, (+p.budget || 0) - (+p.purse || 0)))}</div><strong>${money(p.purse)}</strong><small>REMAINING BUDGET · MAX BID ${money(p.maxBid)}</small>` : `<div>${esc(p.role || p.category)} · ${esc(p.village)}</div><small>${esc(p.statSeason || '')} · BASE ${money(p.base)}</small><strong>${esc((p.status || 'pending').toUpperCase())}${p.status === 'sold' ? ' · ' + money(p.price) : ''}</strong><small>${pic(t === null || t === void 0 ? void 0 : t.logo)} ${esc((t === null || t === void 0 ? void 0 : t.name) || p.team || '')}</small>`}</section>`; }).join('') || '<p>No matching records</p>'}</div>`; if (board.dataset.ovHtml27 !== html || !board.querySelector('.ovGrid27')) {
    board.innerHTML = html;
    board.dataset.ovHtml27 = html;
} }

};
modules["break-v24"]=function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.stopBreak24 = stopBreak24;
exports.renderBreak24 = renderBreak24;
let frame = 0, audio, lastBeep = -1;
function stopBreak24() { cancelAnimationFrame(frame); frame = 0; lastBeep = -1; }
const esc = s => String(s !== null && s !== void 0 ? s : '').replace(/[&<>"']/g, x => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[x])), pic = u => { try {
    return new URL(u).protocol === 'https:' ? `<img src="${esc(u)}">` : '';
}
catch (_a) {
    return '';
} }, money = n => '₹' + Number(n || 0).toLocaleString('en-IN');
function renderBreak24(board, o) { cancelAnimationFrame(frame); let s = o.settings || {}, b = s.break24 || {}, ps = Object.values(o.roster || {}), sold = ps.filter(p => p.status === 'sold'), teams = Object.values(o.teams || {}); let rows = [...sold]; if (b.historyMode === 'highest')
    rows.sort((a, b) => b.price - a.price);
else if (b.historyMode === 'team')
    rows.sort((a, b) => String(a.team).localeCompare(String(b.team)));
else
    rows.sort((a, b) => (b.soldAt || 0) - (a.soldAt || 0)); if (b.historyMode === 'recent')
    rows = rows.slice(0, 20); let slides = Object.values(b.groups || {}).filter(g => g.on !== false).flatMap(g => Object.values(g.photos || {}).filter(p => p.url).map(p => (Object.assign(Object.assign({}, p), { name: g.name })))), span = slides.reduce((a, p) => a + Math.max(1, +p.sec || 5), 0), sponsors = Object.values(s.breakPhotos || {}); let cards = rows.map(p => { var _a; return `<div class="b24card">${b.photos !== false ? pic(p.photo) : ''}<div><strong>${esc(p.name)}</strong><small>${esc(p.role || p.category)} · ${esc(p.village)}</small><small>${b.logos !== false ? pic((_a = teams.find(t => t.id === p.teamId)) === null || _a === void 0 ? void 0 : _a.logo) : ''}${esc(p.team)}</small><b>${money(p.price)}</b></div></div>`; }).join(''); board.innerHTML = `<div class="b24 ${esc(b.theme)}"><div class="b24stadium"></div><div class="b24beam"></div><div class="b24ring"><i></i><i></i><i></i></div><div class="b24top"><aside id="b24left" ${b.show === false ? 'hidden' : ''}><h3></h3><div></div></aside><main><small>${esc(o.title || 'AGCC 2027')}</small><h1>${esc(s.breakTitle || 'AUCTION BREAK')}</h1><div id="b24clock"><strong></strong><small>TIME REMAINING</small></div><p>${esc(s.breakSubtitle || 'WE WILL BE BACK SHORTLY')}</p></main><aside id="b24right" ${s.breakPhotoOn === false ? 'hidden' : ''}><h3>OUR SPONSORS</h3><div></div></aside></div><div class="b24history" ${b.history === false ? 'hidden' : ''}><header>${esc(({ recent: 'RECENTLY SOLD', all: 'ALL SOLD PLAYERS', highest: 'HIGHEST SOLD', team: 'TEAM WISE' })[b.historyMode] || 'RECENTLY SOLD')} <span>SOLD ${sold.length} · UNSOLD ${ps.filter(p => p.status === 'unsold').length} · TOTAL ${money(sold.reduce((a, p) => a + Number(p.price || 0), 0))}</span></header><div class="b24clip"><div class="b24track">${cards || 'No sold players yet'}${cards}</div></div></div><footer><span>${esc(s.breakTicker || 'AGCC 2027 • AUCTION WILL RESUME SHORTLY')}</span></footer></div>`; let root = board.firstElementChild, clock = root.querySelector('#b24clock'), track = root.querySelector('.b24track'), left = root.querySelector('#b24left'), right = root.querySelector('#b24right'), prev = -1, prevS = -1; clock.hidden = b.timerShow === false; let epoch = b.epoch || Date.now(); function tick() { var _a, _b; if (!root.isConnected)
    return; let now = Date.now(), elapsed = Math.max(0, (now - epoch) / 1000), n = b.end ? Math.max(0, Math.ceil((b.end - now) / 1000)) : Math.max(0, (_b = (_a = b.remaining) !== null && _a !== void 0 ? _a : b.duration) !== null && _b !== void 0 ? _b : 300); let urgent = n > 0 && n <= 10 && !clock.hidden; root.classList.toggle('urgent', urgent); clock.querySelector('strong').textContent = n === 0 ? 'GO' : urgent ? String(n) : String(Math.floor(n / 60)).padStart(2, '0') + ':' + String(n % 60).padStart(2, '0'); clock.querySelector('small').textContent = n === 0 ? 'READY TO RESUME' : urgent ? 'GET READY' : 'TIME REMAINING'; if (urgent && n !== lastBeep && b.sound && s.sound !== false && (s.output === 'all' || (s.output || 'obs') === (document.body.classList.contains('projector') ? 'projector' : 'obs'))) {
    try {
        audio || (audio = new AudioContext());
        let osc = audio.createOscillator(), gain = audio.createGain();
        osc.frequency.value = 650;
        gain.gain.value = .07;
        osc.connect(gain).connect(audio.destination);
        osc.start();
        osc.stop(audio.currentTime + .12);
    }
    catch (_c) { }
} lastBeep = n; if (slides.length) {
    let v = elapsed % span, i = 0;
    while (i < slides.length - 1 && v >= Math.max(1, +slides[i].sec || 5)) {
        v -= Math.max(1, +slides[i].sec || 5);
        i++;
    }
    if (b.manual != null)
        i = Math.max(0, Math.min(slides.length - 1, b.manual));
    if (i !== prev) {
        prev = i;
        left.querySelector('h3').textContent = slides[i].name;
        flip25(left.querySelector('div'), pic(slides[i].url) + `<section><b>${esc(slides[i].person)}</b><strong>${esc(slides[i].role)}</strong><small>${esc(slides[i].extra)}</small></section>`, slides[i].sec);
    }
}
else {
    left.querySelector('h3').textContent = 'AGCC 2027';
} if (sponsors.length) {
    let i = Math.floor(elapsed / Math.max(1, s.breakPhotoInterval || 5)) % sponsors.length;
    if (i !== prevS) {
        prevS = i;
        flip25(right.querySelector('div'), pic(sponsors[i]), s.breakPhotoInterval);
    }
} let width = track.scrollWidth / 2; track.style.transform = rows.length ? `translateX(-${elapsed * Math.max(1, +b.speed || 65) % Math.max(1, width)}px)` : 'none'; frame = requestAnimationFrame(tick); } tick(); }
function flip25(el, html, seconds) { const old = el.innerHTML; el.getAnimations().forEach(a => a.cancel()); const ms = Math.min(600, Math.max(120, (+seconds || 5) * 250)); if (!old) {
    el.innerHTML = html;
    return;
} el.animate([{ transform: 'perspective(900px) rotateY(0deg)' }, { transform: 'perspective(900px) rotateY(90deg)' }], { duration: ms / 2, fill: 'forwards' }).onfinish = () => { el.innerHTML = html; el.animate([{ transform: 'perspective(900px) rotateY(-90deg)' }, { transform: 'perspective(900px) rotateY(0deg)' }], { duration: ms / 2, fill: 'forwards' }); }; }

};
modules["broadcast-v23"]=function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.renderV23 = renderV23;
function renderV23(o, projector, screen, h) {
    var _a;
    const stage = document.getElementById('stage'), lower = document.getElementById('lower');
    const n = Number((_a = (document.body.dataset.theme || '').match(/^v23-(\d+)$/)) === null || _a === void 0 ? void 0 : _a[1]);
    const active = n >= 6 && n <= 17 && screen === 'live' && !!o.player;
    stage.classList.toggle('v23-active', active);
    stage.classList.toggle('v23-live', active && projector);
    stage.dataset.v23 = active ? n : '';
    if (!active)
        return;
    const { esc, money, playerPic, stats, bidCards } = h, p = o.player, l = o.live || {};
    const title = ['IPL PREMIUM', 'NEON HOLOGRAM', 'ROYAL GOLD', 'BID BATTLE', 'CRYSTAL GLASS', 'DIGITAL RADAR', 'SIDE TOWER', 'CARBON SPORTS', 'EMERALD ELITE', 'ULTRA COMPACT'];
    const live = ['MEGA AUCTION ARENA', 'HOLOGRAM UNIVERSE', 'GOLDEN PALACE', 'BATTLE ARENA', 'DIGITAL COMMAND CENTER', 'CYBERPUNK 2077', 'PROFESSIONAL TV STUDIO', 'PLAYER PORTAL', 'AGCC SIGNATURE', 'GIANT LED BOARD'];
    lower.innerHTML = `<div class="v23-decor" aria-hidden="true"></div><div class="v23-photo">${playerPic(p)}</div><div class="v23-info"><small>${esc(l.status === 'bidding' ? 'LIVE AUCTION' : (l.status || 'LIVE').toUpperCase())}</small><h1>${esc(p.name)}</h1><p>${esc(p.role || p.category || '')} ${p.village ? ' • ' + esc(p.village) : ''}</p><div class="v23-base">BASE PRICE <b>${money(p.base)}</b></div></div><div class="v23-bids">${bidCards(o)}</div><div class="v23-stats">${stats(p)}</div>`;
}

};
modules["hologram-v22"]=function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.stopHolo = stopHolo;
exports.holo = holo;
exports.ipl = ipl;
exports.biddingHolo = biddingHolo;
let active = null;
const esc = s => String(s !== null && s !== void 0 ? s : '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const money = n => '₹' + Number(n || 0).toLocaleString('en-IN');
const img = u => { try {
    let x = new URL(u);
    return x.protocol === 'https:' ? `<img src="${esc(x.href)}" alt="">` : '';
}
catch (_a) {
    return '';
} };
function stopHolo() { var _a; if (!active)
    return; let a = active; active = null; a.dead = true; clearInterval(a.timer); cancelAnimationFrame(a.frame); (_a = a.dispose) === null || _a === void 0 ? void 0 : _a.call(a); a.root.remove(); }
function holo(board, o, screen, field) { var _a; let c = ((_a = o.live) === null || _a === void 0 ? void 0 : _a[field + 'Showcase']) || {}, key = JSON.stringify([screen, field, c]); if ((active === null || active === void 0 ? void 0 : active.key) !== key) {
    stopHolo();
    board.replaceChildren();
    let root = document.createElement('div');
    root.className = 'holo21';
    root.innerHTML = '<div class="arena21"></div><div class="loading22">LOADING 3D HOLOGRAM…</div>';
    board.append(root);
    let a = active = { key, root, tick: 0, o, screen, c };
    a.timer = setInterval(() => { a.tick++; paint(a); }, 1000 * (Number(c.interval) || 10));
    build(a).catch(e => { console.warn(e); if (!a.dead) {
        var cv = document.createElement("canvas");
        cv.width = 1600;
        cv.height = 900;
        cv.style.cssText = "position:absolute;inset:5%;width:90%;height:90%";
        a.root.appendChild(cv);
        a.ctx = cv.getContext("2d");
        a.tex = {};
        var loading = a.root.querySelector(".loading22");
        if (loading)
            loading.remove();
        paint(a);
    } });
} active.o = o; paint(active); }
const cache = new Map();
function photo(url, a) { if (!url)
    return null; try {
    if (new URL(url).protocol !== 'https:')
        return null;
}
catch (_a) {
    return null;
} if (!cache.has(url)) {
    let im = new Image();
    im.crossOrigin = 'anonymous';
    cache.set(url, im);
    im.onload = () => { if (active)
        paint(active); };
    im.src = url;
} let im = cache.get(url); return im.complete && im.naturalWidth ? im : null; }
function paint(a) { if (!a.ctx)
    return; let { o, screen, c, ctx: g } = a, ts = Object.values(o.teams || {}), ps = Object.values(o.roster || {}), pages = []; if (screen === 'teams') {
    for (let i = 0; i < Math.max(1, ts.length); i += 8)
        pages.push({ title: 'TEAM OVERVIEW', items: ts.slice(i, i + 8) });
}
else if (screen === 'players') {
    for (let i = 0; i < Math.max(1, ps.length); i += 8)
        pages.push({ title: 'PLAYER LIST', items: ps.slice(i, i + 8) });
}
else {
    let n = Math.max(0, ts.findIndex(t => t.id === c.team)), ordered = ts.slice(n).concat(ts.slice(0, n));
    if (screen === 'showcase' && !c.auto)
        ordered = ordered.slice(0, 1);
    for (let t of ordered) {
        let list = ps.filter(p => p.status === 'sold' && (p.teamId ? p.teamId === t.id : p.team === t.name));
        for (let i = 0; i < Math.max(1, list.length); i += 12)
            pages.push({ title: t.name + ' • TEAM SQUAD', team: t, items: list.slice(i, i + 12) });
    }
} let page = pages[a.tick % pages.length] || { title: 'NO DATA', items: [] }; g.clearRect(0, 0, 1600, 900); function text(v, x, y, size = 30, color = '#e8fbff', align = 'left', max = 1400) { g.font = `bold ${size}px Arial`; g.fillStyle = color; g.textAlign = align; g.fillText(String(v !== null && v !== void 0 ? v : '—'), x, y, max); } function box(x, y, w, h, fill = 'rgba(4,40,65,.48)') { g.fillStyle = fill; g.fillRect(x, y, w, h); g.strokeStyle = '#55dfff'; g.lineWidth = 2; g.strokeRect(x, y, w, h); } function image(u, x, y, w, h, fallback) { let im = photo(u, a); if (im) {
    let k = Math.min(w / im.width, h / im.height);
    g.drawImage(im, x + (w - im.width * k) / 2, y + (h - im.height * k) / 2, im.width * k, im.height * k);
}
else {
    text(fallback || '—', x + w / 2, y + h * .65, 36, '#85dfff', 'center', w);
} } box(22, 22, 1556, 856, 'rgba(3,28,47,.46)'); g.shadowColor = '#00dfff'; g.shadowBlur = 24; g.strokeStyle = '#8cfaff'; g.lineWidth = 5; g.strokeRect(25, 25, 1550, 850); g.shadowBlur = 0; text(o.title || 'AGCC AUCTION 2027', 800, 66, 27, '#8cefff', 'center'); text(page.title, 800, 122, 46, '#fff', 'center'); if (page.team) {
    image(page.team.logo, 45, 40, 90, 90, page.team.short);
    text(`${page.team.count}/${page.team.limit} PLAYERS • REMAINING ${money(page.team.purse)}`, 800, 165, 27, '#a4faff', 'center');
} if (screen === 'teams') {
    page.items.forEach((t, i) => { let x = 55 + i % 4 * 375, y = 155 + Math.floor(i / 4) * 330; box(x, y, 360, 310); image(t.logo, x + 115, y + 12, 130, 130, t.short); text(t.name, x + 180, y + 175, 30, '#fff', 'center', 340); text(`${t.count}/${t.limit} PLAYERS`, x + 180, y + 215, 26, '#9efaff', 'center'); text(money(t.purse) + ' LEFT', x + 180, y + 254, 31, '#ffe19a', 'center'); text('MAX BID ' + (t.maxBid == null ? '—' : money(t.maxBid)), x + 180, y + 287, 24, '#a7efff', 'center'); });
}
else if (page.team) {
    page.items.forEach((p, i) => { let x = 55 + i % 3 * 500, y = 190 + Math.floor(i / 3) * 157; box(x, y, 485, 145); image(p.photo, x + 8, y + 8, 115, 129, '—'); text(p.name, x + 135, y + 42, 30, '#fff', 'left', 335); text(p.role || p.category, x + 135, y + 80, 25, '#a7efff', 'left', 335); text(money(p.price), x + 135, y + 120, 32, '#ffe19a'); });
}
else {
    let cols = [125, 510, 790, 1030, 1290];
    ['PLAYER', 'ROLE', 'VILLAGE', 'STATUS / TEAM', 'PRICE'].forEach((v, i) => text(v, cols[i], 170, 23, '#9efaff'));
    page.items.forEach((p, i) => { let y = 190 + i * 77; box(55, y, 1490, 69); image(p.photo, 65, y + 4, 55, 60, ''); [p.name, p.role || p.category, p.village, (p.status || 'available') + ' ' + (p.team || ''), money(p.price || p.base)].forEach((v, j) => text(v, cols[j], y + 45, 26, j === 4 ? '#ffe19a' : '#e8fbff', 'left', [370, 270, 230, 250, 240][j])); });
} if (!page.items.length)
    text('NO ENTRIES YET', 800, 450, 40, '#fff', 'center'); for (let y = 30; y < 870; y += 8) {
    g.fillStyle = 'rgba(100,230,255,.045)';
    g.fillRect(30, y, 1540, 2);
} text('ARATI GRAM CRICKET CARNIVAL  •  ' + (pages.length ? a.tick % pages.length + 1 : 0) + '/' + pages.length, 800, 852, 23, '#8cefff', 'center'); a.tex.needsUpdate = true; }
async function build(a) { const T = await window.agThree(); if (a.dead)
    return; let scene = new T.Scene(); scene.background = new T.Color(0x071422); scene.fog = new T.FogExp2(0x071422, .025); let camera = new T.PerspectiveCamera(45, 1920 / 1080, .1, 100), r = new T.WebGLRenderer({ antialias: true }); r.setSize(1920, 1080); a.root.querySelector('.arena21').append(r.domElement); scene.add(new T.HemisphereLight(0xaaddff, 0x172c25, 2)); let light = new T.PointLight(0x00ccff, 180, 60); light.position.set(0, 7, 8); scene.add(light); let mat = (color) => new T.MeshStandardMaterial({ color, metalness: .5, roughness: .35 }); let mesh = (g, m, x, y, z) => { let q = new T.Mesh(g, m); q.position.set(x, y, z); scene.add(q); return q; }; mesh(new T.CylinderGeometry(32, 32, .3, 96), mat(0x164b32), 0, -.3, 0); for (let i = 0; i < 8; i++)
    mesh(new T.CylinderGeometry(20 + i, 19 + i, .65, 96, 1, true), new T.MeshStandardMaterial({ color: i % 2 ? 0x223b53 : 0x101e32, side: T.DoubleSide }), 0, 1 + i * .65, 0); let crowd = new T.InstancedMesh(new T.SphereGeometry(.12, 5, 4), new T.MeshBasicMaterial(), 3000), d = new T.Object3D(); for (let i = 0; i < 3000; i++) {
    let k = i % 8, b = Math.random() * 6.283, rad = 19.5 + k;
    d.position.set(Math.cos(b) * rad, 1.4 + k * .65, Math.sin(b) * rad);
    d.updateMatrix();
    crowd.setMatrixAt(i, d.matrix);
    crowd.setColorAt(i, new T.Color().setHSL(Math.random(), .5, .35));
} scene.add(crowd); for (let i = 0; i < 8; i++) {
    let b = i * Math.PI / 4;
    for (let j = 0; j < 12; j++)
        mesh(new T.BoxGeometry(.35, .35, .35), new T.MeshBasicMaterial({ color: 0xe6faff }), Math.cos(b) * 25 + (j % 4) * .45, 9 + Math.floor(j / 4) * .45, Math.sin(b) * 25);
} mesh(new T.BoxGeometry(15, .6, 4), mat(0x152b3b), 0, 1, 4); mesh(new T.BoxGeometry(15, .07, 4.05), new T.MeshBasicMaterial({ color: 0xdaa94e }), 0, 1.32, 4); let gold = mat(0xc18c38), wood = mat(0x69351b); mesh(new T.CylinderGeometry(.65, .75, .2, 32), wood, -4, 1.45, 4); let head = mesh(new T.CylinderGeometry(.38, .38, 1, 32), gold, -4, 1.95, 4); head.rotation.z = 1.57; let handle = mesh(new T.CylinderGeometry(.09, .12, 2, 24), wood, -4, 1.65, 5); handle.rotation.x = 1.25; let cv = document.createElement('canvas'); cv.width = 1600; cv.height = 900; a.ctx = cv.getContext('2d'); a.tex = new T.CanvasTexture(cv); a.tex.colorSpace = T.SRGBColorSpace; let panel = mesh(new T.PlaneGeometry(12.8, 7.2), new T.MeshBasicMaterial({ map: a.tex, transparent: true, depthWrite: false, side: T.DoubleSide }), 0, 5.7, 0); let beam = mesh(new T.CylinderGeometry(5.8, .65, 4, 4, 1, true), new T.MeshBasicMaterial({ color: 0x00cfff, transparent: true, opacity: .07, side: T.DoubleSide, depthWrite: false }), 0, 3, 0); beam.rotation.y = Math.PI / 4; let ring = mesh(new T.TorusGeometry(1.2, .045, 12, 64), new T.MeshBasicMaterial({ color: 0x55eeff }), 0, 1.4, 0); ring.rotation.x = Math.PI / 2; camera.position.set(2, 6, 19); camera.lookAt(0, 4.6, 0); paint(a); a.root.querySelector('.loading22').remove(); a.dispose = () => { scene.traverse(x => { var _a, _b; (_a = x.geometry) === null || _a === void 0 ? void 0 : _a.dispose(); (_b = x.material) === null || _b === void 0 ? void 0 : _b.dispose(); }); a.tex.dispose(); r.dispose(); r.domElement.remove(); }; function loop(t) { if (a.dead)
    return; a.frame = requestAnimationFrame(loop); camera.position.x = 2 + Math.sin(t * .00025) * 1.1; camera.lookAt(0, 4.6, 0); panel.rotation.y = -.12 + Math.sin(t * .0004) * .045; panel.position.y = 5.7 + Math.sin(t * .001) * .08; beam.material.opacity = .065 + Math.sin(t * .002) * .02; r.render(scene, camera); } a.frame = requestAnimationFrame(loop); }
function ipl(o) { let p = o.player, l = o.live || {}, ts = Object.values(o.teams || {}), t = ts.find(t => t.id === l.team) || o.team, prev = ts.find(t => { var _a; return t.id === ((_a = l.previousBid) === null || _a === void 0 ? void 0 : _a.team) && t.id !== l.team; }); let stats = [['MTS', p.statMatches], ['RUNS', p.statRuns], ['WKTS', p.statWickets], ['BEST', p.statBest], ['SR', p.statStrike], ['ECON', p.statEconomy]].filter(x => x[1] != null && x[1] !== ''); return `<div class="ipl21"> <div class="portrait21">${img(p.photo)}</div><div class="iplrow21"><aside>${img(t === null || t === void 0 ? void 0 : t.logo)}</aside><section>BASE PRICE<strong>${money(p.base)}</strong></section><section><b>${esc(p.name)}</b><small>${esc(p.role || p.category)} • ${esc(p.village || '')}</small></section><section>${esc(l.status === 'sold' ? 'SOLD' : l.status === 'unsold' ? 'UNSOLD' : 'CURRENT BID')}<strong>${money(l.bid)}</strong></section><aside>${img(prev === null || prev === void 0 ? void 0 : prev.logo)}</aside></div><footer>${stats.length ? esc(p.statSeason || '2026') + ' SEASON • ' + stats.map(([k, v]) => k + ' ' + esc(v)).join('　 •　 ') : 'AGCC AUCTION 2027'}</footer></div>`; }
function biddingHolo(o) { let p = o.player, l = o.live || {}, ts = Object.values(o.teams || {}), t = ts.find(x => x.id === l.team) || o.team, prev = ts.find(x => { var _a; return x.id === ((_a = l.previousBid) === null || _a === void 0 ? void 0 : _a.team) && x.id !== l.team; }); let team = (x, win) => x ? `<section class="${win ? 'winner22' : ''}">${img(x.logo)}<small>MAX BID</small><b>${x.maxBid == null ? '—' : money(x.maxBid)}</b></section>` : ''; return `<div class="bidHolo22"><div class="orbit22">${img(p.photo)}</div><h1>${esc(p.name)}</h1><small>${esc(p.role || p.category)} • ${esc(p.village)}</small><label>${esc(l.status === 'sold' ? 'SOLD' : l.status === 'unsold' ? 'UNSOLD' : 'CURRENT BID')}</label><strong>${money(l.bid)}</strong><div class="duel22">${team(t, true)}${prev ? '<b>VS</b>' + team(prev, false) : ''}</div><div class="scan22"></div></div>`; }

};
modules["welcome-v20"]=function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.stopWelcome = stopWelcome;
exports.welcomeArena = welcomeArena;
const entry_v31_js_v_36_1 = require("./entry-v31.js?v=36");
let active = null;
function stopWelcome() { var _a; if (!active)
    return; active.dead = true; cancelAnimationFrame(active.frame); (_a = active.dispose) === null || _a === void 0 ? void 0 : _a.call(active); active.root.remove(); active = null; }
function welcomeArena(board, o) { var _a; const w = ((_a = o.settings) === null || _a === void 0 ? void 0 : _a.welcome20) || {}, mode = w.mode || 'both'; let entries = []; if (w.source === 'manual') {
    entries = (w.selected || []).filter(x => mode === 'both' || x.startsWith(mode + ':')).map(x => ({ src: x.slice(x.indexOf(':') + 1), name: '' }));
    entries.push(...(w.urls || []).map(src => ({ src, name: '' })));
}
else {
    if (mode !== 'player')
        entries.push(...Object.values(o.teams || {}).map(t => ({ src: t.logo, name: t.name })));
    if (mode !== 'logo')
        entries.push(...Object.values(o.roster || {}).filter(p => p.photo).map(p => ({ src: p.photo, name: p.name })));
} if (w.carousel29) {
    const c = w.carousel29, s = o.settings || {};
    entries = [];
    if (c.teams)
        entries.push(...Object.values(o.teams || {}).filter(t => t.logo).map(t => ({ src: t.logo, name: t.name })));
    if (c.players)
        entries.push(...Object.values(o.roster || {}).filter(p => p.photo).map(p => ({ src: p.photo, name: p.name })));
    if (c.members)
        entries.push(...Object.values(s.members || {}).filter(m => m.photo).map(m => ({ src: m.photo, name: m.name, role: m.role })));
    if (c.sponsors)
        entries.push(...Object.values(s.breakPhotos || {}).map(m => typeof m === 'string' ? { src: m, name: 'OFFICIAL SPONSOR' } : { src: m.url || m.photo, name: m.name || 'OFFICIAL SPONSOR' }).filter(m => m.src));
} const key = JSON.stringify([w, entries, o.title]); if ((active === null || active === void 0 ? void 0 : active.key) === key)
    return; stopWelcome(); board.replaceChildren(); let root = document.createElement('div'); root.style.cssText = 'position:absolute;inset:0;overflow:hidden;background:#09091e;color:#ffdc80;text-align:center;font-family:Arial'; board.append(root); let title = document.createElement('div'); title.style.cssText = 'position:absolute;z-index:2;top:35px;width:100%;font-weight:900;font-size:78px;text-shadow:0 5px #916021,0 0 25px #ffc548'; title.textContent = w.title || o.title || 'AGCC AUCTION 2027'; root.append(title); let sub = document.createElement('div'); sub.style.cssText = 'position:absolute;z-index:2;top:130px;width:100%;font-size:24px;letter-spacing:5px;color:white'; sub.textContent = 'ARATI GRAM CRICKET CARNIVAL'; root.append(sub); let foot = document.createElement('div'); foot.style.cssText = 'position:absolute;bottom:35px;width:100%;z-index:2;font-size:30px;letter-spacing:7px'; foot.textContent = w.footer || 'WELCOME TO THE MEGA AUCTION'; root.append(foot); if (w.logo) {
    let img = new Image();
    img.src = w.logo;
    img.style.cssText = 'position:absolute;left:45px;top:35px;width:120px;height:120px;object-fit:contain;z-index:3';
    root.append(img);
} let a = active = { key, root, dead: false }; build(a, w, entries).catch(e => { if (!a.dead) {
    window.agWelcomeFallback(a, w, entries);
    console.warn(e);
} }); }
async function build(a, w, entries) { const T = await window.agThree(); if (a.dead)
    return; const scene = new T.Scene(); scene.background = new T.Color(0x09091e); scene.fog = new T.FogExp2(0x100a25, .018); const camera = new T.PerspectiveCamera(46, 1920 / 1080, .1, 160), renderer = new T.WebGLRenderer({ antialias: true }); renderer.setSize(1920, 1080); renderer.toneMapping = T.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.45; renderer.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%'; a.root.prepend(renderer.domElement); scene.add(new T.HemisphereLight(0xaaaaff, 0x29152a, 2.3)); for (let [c, p, x, y, z] of [[0xd840ff, 160, -9, 8, 2], [0x3388ff, 180, 10, 7, -3], [0xffc16b, 100, 0, 9, 8]]) {
    let l = new T.PointLight(c, p, 80, 1.5);
    l.position.set(x, y, z);
    scene.add(l);
} const mat = (color, metalness = .2, roughness = .35) => new T.MeshStandardMaterial({ color, metalness, roughness }), gold = mat(0xeeb94c, .85, .23), wood = mat(0x582716), dark = mat(0x17152c, .65); function mesh(g, m, x, y, z, parent = scene) { let o = new T.Mesh(g, m); o.position.set(x, y, z); parent.add(o); return o; } function cyl(r, h, y, m) { return mesh(new T.CylinderGeometry(r, r, h, 96), m, 0, y, 0); } function neon(r, t, y, c) { let o = mesh(new T.TorusGeometry(r, t, 12, 128), new T.MeshBasicMaterial({ color: c }), 0, y, 0); o.rotation.x = Math.PI / 2; } cyl(35, .3, -.3, mat(0x243b2d)); for (let i = 0; i < 4; i++) {
    cyl(5.2 - i * .65, .45, i * .45, dark);
    cyl(5.22 - i * .65, .045, i * .45 + .23, gold);
} neon(3.3, .055, 1.6, 0xffca60); for (let i = 0; i < 9; i++) {
    let r = 19 + i * .8;
    mesh(new T.CylinderGeometry(r + .8, r, .6, 96, 1, true), new T.MeshStandardMaterial({ color: i % 2 ? 0x242044 : 0x131c3a, side: T.DoubleSide }), 0, 1.4 + i * .62, 0);
} let crowd = new T.InstancedMesh(new T.SphereGeometry(.095, 5, 4), new T.MeshBasicMaterial({ color: 0xffffff }), 4200), dummy = new T.Object3D(); for (let i = 0; i < 4200; i++) {
    let row = i % 9, b = Math.random() * Math.PI * 2, r = 19.3 + row * .8;
    dummy.position.set(Math.cos(b) * r, 1.85 + row * .62 + Math.random() * .2, Math.sin(b) * r);
    dummy.updateMatrix();
    crowd.setMatrixAt(i, dummy.matrix);
    crowd.setColorAt(i, new T.Color().setHSL(Math.random(), .5, .2 + Math.random() * .45));
} scene.add(crowd); for (let i = 0; i < 12; i++)
    for (let j = 0; j < 5; j++)
        mesh(new T.SphereGeometry(.18, 8, 6), new T.MeshBasicMaterial({ color: 0xffeed0 }), Math.cos(i * Math.PI / 6) * 24, 9 + j * .35, Math.sin(i * Math.PI / 6) * 24); const ring = new T.Group(); scene.add(ring); ring.position.y = 8.4; let panels = []; for (let i = 0; i < 8; i++) {
    let cv = document.createElement('canvas');
    cv.width = 512;
    cv.height = 256;
    let ctx = cv.getContext('2d'), tex = new T.CanvasTexture(cv);
    tex.colorSpace = T.SRGBColorSpace;
    mesh(new T.CylinderGeometry(7.5, 7.5, 2.25, 32, 1, true, i * Math.PI / 4, Math.PI / 4 - .012), new T.MeshBasicMaterial({ map: tex, side: T.DoubleSide }), 0, 0, 0, ring);
    panels.push({ ctx, tex, seq: 0 });
} function paint(panel, item) { let { ctx, tex } = panel, seq = ++panel.seq; function base() { let g = ctx.createLinearGradient(0, 0, 512, 256); g.addColorStop(0, '#071b42'); g.addColorStop(.5, '#25387a'); g.addColorStop(1, '#101638'); ctx.fillStyle = g; ctx.fillRect(0, 0, 512, 256); ctx.strokeStyle = '#67caff'; ctx.lineWidth = 7; ctx.strokeRect(5, 5, 502, 246); ctx.fillStyle = 'white'; ctx.font = 'bold 25px Arial'; ctx.textAlign = 'center'; ctx.fillText((item === null || item === void 0 ? void 0 : item.name) || 'AGCC 2027', 256, (item === null || item === void 0 ? void 0 : item.role) ? 211 : 235, 480); if (item === null || item === void 0 ? void 0 : item.role) {
    ctx.font = 'bold 19px Arial';
    ctx.fillStyle = '#ffdc80';
    ctx.fillText(item.role, 256, 238, 480);
} } base(); tex.needsUpdate = true; if (!(item === null || item === void 0 ? void 0 : item.src))
    return; let img = new Image(); img.crossOrigin = 'anonymous'; img.onload = () => { if (a.dead || seq !== panel.seq)
    return; base(); let scale = Math.min(470 / img.width, (item.role ? 175 : 190) / img.height); if (w.bottom35 && w.bottom35 !== 'original') {
    (0, entry_v31_js_v_36_1.photo35)(ctx, img, 256 - img.width * scale / 2, 12, img.width * scale, img.height * scale, w.bottom35);
}
else
    ctx.drawImage(img, 256 - img.width * scale / 2, 12, img.width * scale, img.height * scale); tex.needsUpdate = true; }; img.src = item.src; } let page = 0; function refresh() { panels.forEach((p, i) => paint(p, entries[(page * 8 + i) % entries.length])); } refresh(); for (let y of [7.15, 9.65])
    neon(7.55, .085, y, 0xf477ff); neon(6.2, .04, 6.7, 0x6cbcff); const hammer = new T.Group(); scene.add(hammer); for (let [r, h, y, m] of [[.8, 1.85, 0, gold], [1.05, .34, 1.02, wood], [1.05, .34, -1.02, wood], [.96, .1, 1.22, gold], [.96, .1, -1.22, gold]])
    mesh(new T.CylinderGeometry(r, r, h, 48), m, 0, y, 0, hammer); let handle = mesh(new T.CylinderGeometry(.17, .26, 3.9, 32), wood, 2.45, 0, 0, hammer); handle.rotation.z = Math.PI / 2; let band = mesh(new T.CylinderGeometry(.31, .31, .35, 32), gold, .8, 0, 0, hammer); band.rotation.z = Math.PI / 2; hammer.scale.setScalar(1.25); let stars = new Float32Array(2100); for (let i = 0; i < stars.length; i += 3) {
    stars[i] = (Math.random() - .5) * 42;
    stars[i + 1] = Math.random() * 18;
    stars[i + 2] = (Math.random() - .5) * 42;
} let sg = new T.BufferGeometry(); sg.setAttribute('position', new T.BufferAttribute(stars, 3)); scene.add(new T.Points(sg, new T.PointsMaterial({ color: 0xdca9ff, size: .065, transparent: true, opacity: .8 }))); a.dispose = () => { scene.traverse(x => { var _a, _b; (_a = x.geometry) === null || _a === void 0 ? void 0 : _a.dispose(); if (x.material) {
    (_b = x.material.map) === null || _b === void 0 ? void 0 : _b.dispose();
    x.material.dispose();
} }); renderer.dispose(); renderer.forceContextLoss(); }; let start = null; function frame(t) { if (a.dead)
    return; start !== null && start !== void 0 ? start : (start = t); let s = (t - start) / 1000, next = Math.floor(s / 12); if (next !== page && entries.length > 8) {
    page = next;
    refresh();
} let angle = .12 + (w.camera === false ? 0 : s * .108); ring.rotation.y = s * .16 * (Number(w.speed) || 3) / 3; let h = w.hammer === false ? 0 : s; hammer.position.set(-.6, 4.5 + Math.sin(h * 1.4) * .3, 0); hammer.rotation.set(.12, Math.sin(h * .5) * .35, -.48 + Math.sin(h) * .08); camera.position.set(Math.sin(angle) * 24, 9, Math.cos(angle) * 24); if (w.shake29) {
    let phase = s % 10;
    if (phase < .45) {
        let amp = .13 * (1 - phase / .45);
        camera.position.x += Math.sin(phase * 100) * amp;
        camera.position.y += Math.cos(phase * 87) * amp;
    }
} camera.lookAt(0, 5.3, 0); renderer.render(scene, camera); a.frame = requestAnimationFrame(frame); } a.frame = requestAnimationFrame(frame); }

};
modules["management-v25"]=function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateManagement25 = updateManagement25;
let key = '', timer;
function updateManagement25(s, projector, screen, { esc, pic }) { var _a, _b, _c, _d, _e, _f; let a = ((_a = s.management25) === null || _a === void 0 ? void 0 : _a[projector ? 'projector' : 'obs']) || {}, on = (_c = (_b = a.screens) === null || _b === void 0 ? void 0 : _b[screen]) !== null && _c !== void 0 ? _c : (screen === 'live' && (projector ? s.memberOn : s.memberObs) !== false), members = Object.values(s.members || {}).filter(m => m.name), next = JSON.stringify([a, on, members, s.memberInterval]); if (next === key)
    return; key = next; clearInterval(timer); (_d = document.getElementById('management25')) === null || _d === void 0 ? void 0 : _d.remove(); (_e = document.getElementById('management14')) === null || _e === void 0 ? void 0 : _e.remove(); if (!on || !members.length)
    return; let el = document.createElement('div'); el.id = 'management25'; el.className = `m25 t${Math.max(0, Math.min(4, +a.theme || 0))} ${['tr', 'tl', 'br', 'bl'].includes(a.position) ? a.position : 'tr'} ${['small', 'medium', 'large'].includes(a.size) ? a.size : 'small'}`; el.style.setProperty('--speed', Math.max(1, Math.min(20, +a.speed || 4)) + 's'); el.style.setProperty('--glow', Math.max(0, Math.min(40, (_f = a.glow) !== null && _f !== void 0 ? _f : 18)) + 'px'); document.getElementById('stage').append(el); let i = 0; function paint() { let m = members[i++ % members.length]; el.innerHTML = (a.photo !== false ? pic(m.photo) : '') + `<div>${a.name !== false ? `<b>${esc(m.name)}</b>` : ''}${a.role !== false ? `<small>${esc(m.role)}</small>` : ''}</div>`; } paint(); timer = setInterval(paint, 1000 * Math.max(5, +s.memberInterval || 10)); }

};
modules["overlay-v19"]=function(module,exports,require){
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const wel_v33_js_v_36_1 = require("./wel-v33.js?v=36");
const entry_v31_js_v_36_1 = require("./entry-v31.js?v=36");
const overview_v27_js_1 = require("./overview-v27.js");
const break_v24_js_v_25_1 = require("./break-v24.js?v=25");
const broadcast_v23_js_1 = require("./broadcast-v23.js");
const hologram_v22_js_1 = require("./hologram-v22.js");
const welcome_v20_js_v_36_1 = require("./welcome-v20.js?v=36");
const sound_js_1 = require("./sound.js");
const config_js_1 = require("./config.js");
const $ = x => document.getElementById(x), esc = s => String(s !== null && s !== void 0 ? s : '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])), pic = s => { try {
    let u = new URL(s);
    return u.protocol === 'https:' ? `<img src="${esc(u.href)}">` : '';
}
catch (_a) {
    return '';
} }, money = n => '₹' + Number(n || 0).toLocaleString('en-IN');
let music = null, breakWanted = false, breakSettings = {}, localMuted = false, blocked = false, playingRequest = false;
const soundButton = $('audioEnable');
function soundIcon() { if (!soundButton)
    return; soundButton.textContent = localMuted ? '🔇' : '🔊'; soundButton.title = localMuted ? 'Unmute sound' : blocked ? 'Browser blocked autoplay — tap to enable' : 'Mute sound'; soundButton.setAttribute('aria-label', soundButton.title); soundButton.setAttribute('aria-pressed', String(localMuted)); }
function tryMusic() { if (!music || !breakWanted || localMuted || !music.paused || playingRequest)
    return; playingRequest = true; const current = music; current.play().then(() => { if (music === current) {
    blocked = false;
    soundIcon();
} }).catch(e => { if (music === current) {
    blocked = e.name === 'NotAllowedError';
    soundIcon();
    if (!blocked)
        console.warn('Break music playback failed', e);
} }).finally(() => { playingRequest = false; }); }
function breakAudio(on, s) { var _a; breakWanted = on; breakSettings = s; let src = (s.breakUrl || '').trim() || 'assets/sounds/break.wav'; if (!on) {
    music === null || music === void 0 ? void 0 : music.pause();
    if (music)
        music.currentTime = 0;
    blocked = false;
    soundIcon();
    return;
} if (!music || music.dataset.src !== src) {
    music === null || music === void 0 ? void 0 : music.pause();
    music = new Audio(src);
    music.dataset.src = src;
    music.loop = true;
    music.preload = 'auto';
    music.addEventListener('error', () => console.warn('Break music URL could not be loaded', src));
} music.volume = Math.max(0, Math.min(1, ((_a = s.breakVolume) !== null && _a !== void 0 ? _a : 45) / 100)); if (localMuted)
    music.pause();
else
    tryMusic(); }
let audioLast = null, screenLast = null;
document.addEventListener('pointerdown', e => { (0, sound_js_1.unlockSound)(); if (!localMuted)
    (0, entry_v31_js_v_36_1.retryEntryMusic)(); if (e.target !== soundButton && !localMuted)
    tryMusic(); });
soundButton === null || soundButton === void 0 ? void 0 : soundButton.addEventListener('click', () => { var _a; (0, sound_js_1.unlockSound)(); if (((_a = soundButton.dataset.entryAudio) === null || _a === void 0 ? void 0 : _a.startsWith('Tap')) && !localMuted) {
    (0, entry_v31_js_v_36_1.retryEntryMusic)();
    return;
} if (blocked && !localMuted) {
    tryMusic();
    return;
} localMuted = !localMuted; if (localMuted) {
    music === null || music === void 0 ? void 0 : music.pause();
    (0, entry_v31_js_v_36_1.stopEntryMusic)();
}
else
    tryMusic(); soundIcon(); });
soundIcon();
let last = '', timer, first = true;
let showcaseTimer = null, showcaseKey = '', showcaseTick = 0, showcaseData = null;
function playerPic(p) { return `<span class=playerpic>${pic(p.photo)}${p.village ? `<span class="vtag ${/^arati$/i.test(p.village) ? 'arati' : 'other'}">${esc(p.village)}</span>` : ''}</span>`; }
function stats(p) { let a = [['Matches', p.statMatches], ['Runs', p.statRuns], ['Wickets', p.statWickets], ['Best', p.statBest], ['SR', p.statStrike], ['Economy', p.statEconomy]].filter(([k, v]) => v !== '' && v != null); return a.length ? `<div class=prevstats><small>${esc(p.statSeason || '2026')} SEASON STATISTICS</small><div>${a.map(([k, v]) => `<span>${k}<b>${esc(v)}</b></span>`).join('')}</div></div>` : ''; }
function flowers() { let f = document.createElement('div'); f.className = 'flowerlayer'; f.innerHTML = Array.from({ length: 75 }, (_, i) => `<i style="left:${i * 37 % 100}%;animation-delay:${i % 10 * .1}s">${['🌸', '🌺', '🌼', '🌹'][i % 4]}</i>`).join(''); $('stage').append(f); setTimeout(() => f.remove(), 4200); }
function stopShowcase() { clearInterval(showcaseTimer); showcaseTimer = null; showcaseKey = ''; }
function showcase(o, field) { var _a, _b; let c = ((_a = o.live) === null || _a === void 0 ? void 0 : _a[field + 'Showcase']) || {}, ts = Object.values(o.teams || {}), start = Math.max(0, ts.findIndex(t => t.id === c.team)), ordered = ts.slice(start).concat(ts.slice(0, start)), chosen = c.auto ? ordered : ordered.slice(0, 1), pages = chosen.flatMap(t => { let ps = Object.values(o.roster || {}).filter(p => p.status === 'sold' && (p.teamId ? p.teamId === t.id : p.team === t.name)); return Array.from({ length: Math.max(1, Math.ceil(ps.length / 12)) }, (_, i) => ({ t, ps: ps.slice(i * 12, i * 12 + 12), page: i + 1, total: Math.max(1, Math.ceil(ps.length / 12)) })); }); let board = $('screenboard'); if (!pages.length) {
    board.innerHTML = '<div class=breakcenter><h1>No teams</h1></div>';
    return;
} let { t, ps, page, total } = pages[showcaseTick % pages.length]; board.innerHTML = `<div class=showcase><header><small>${esc(o.title || 'AGCC AUCTION')} • TEAM SQUAD</small><div class=showhead>${pic(t.logo)}<div><h1>${esc(t.name)}</h1><p>${t.count}/${t.limit} PLAYERS • ${Math.max(0, t.limit - t.count)} SLOTS LEFT</p></div><aside>USED POINTS <b>${money(((_b = t.budget) !== null && _b !== void 0 ? _b : t.purse) - t.purse)}</b> AVAILABLE POINTS <b>${money(t.purse)}</b></aside></div></header><div class=showgrid>${ps.map(p => `<div class=showplayer>${playerPic(p)}<div><b>${esc(p.name)}</b><small>${esc(p.role || p.category)}</small><strong>${money(p.price)}</strong></div></div>`).join('') || '<p>No players sold yet</p>'}</div><footer>ARATI GRAM CRICKET CARNIVAL • PAGE ${page}/${total}</footer></div>`; }
function updateShowcase(o, field) { var _a; let c = ((_a = o.live) === null || _a === void 0 ? void 0 : _a[field + 'Showcase']) || {}, key = JSON.stringify([field, c]); showcaseData = o; if (key !== showcaseKey) {
    stopShowcase();
    showcaseKey = key;
    showcaseTick = 0;
    showcaseTimer = setInterval(() => { showcaseTick++; showcase(showcaseData, field); }, 1000 * ([5, 10, 15, 20, 30].includes(Number(c.interval)) ? Number(c.interval) : 10));
} showcase(o, field); }
function bidCards(o) { let l = o.live || {}, t = o.team, prev = l.previousBid, teams = Object.values(o.teams || {}), leader = l.team ? (teams.find(x => x.id === l.team) || t) : null, other = teams.find(x => x.id === (prev === null || prev === void 0 ? void 0 : prev.team) && x.id !== l.team); if (l.status !== 'bidding')
    return `<div><strong>${money(l.bid)}</strong><br>${esc((t === null || t === void 0 ? void 0 : t.name) || 'WAITING FOR BID')}</div>`; let card = (team, win) => `<section class="bid19 ${win ? 'leader19' : ''}"><div class="logo19 ${win && l.team ? 'activeBid26' : ''}" style="--ring26:${/^#[0-9a-f]{6}$/i.test(team.color || '') ? team.color : '#ffdc72'}" aria-label="${esc(team.name)}">${pic(team.logo) || `<span>${esc(team.short || '—')}</span>`}</div><small>MAX BID</small><b>${Number.isFinite(team.maxBid) ? money(team.maxBid) : '—'}</b></section>`; return `<div class="duel19"><strong class="amount19">${money(l.bid)}</strong><div class="pair19">${leader ? card(leader, true) : ''}${leader && other ? '<span class="vs19">VS</span>' + card(other, false) : ''}</div></div>`; }
function resize() { $('stage').style.transform = `scale(${innerWidth / 1920},${innerHeight / 1080})`; }
onresize = resize;
resize();
function draw(o) { var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q, _r; if (!o)
    return; let l = o.live || {}, p = o.player, t = o.team, s = o.settings || {}; let projector = document.body.classList.contains('projector'); $('brand').textContent = o.title || 'AGCC AUCTION 2027'; document.body.dataset.theme = (projector ? s.viewTheme : s.obsTheme) || 'emerald'; let ae = l.event, screen = (projector ? l.screen : l.obsScreen) || 'live', enabled = (s.output || 'obs') === (projector ? 'projector' : 'obs') || s.output === 'all'; document.body.dataset.photo35 = ((_a = s.photo35) === null || _a === void 0 ? void 0 : _a[screen]) || 'particles'; document.body.dataset.management35 = ((_b = s.photo35) === null || _b === void 0 ? void 0 : _b.management) || 'particles'; const isWelcome28 = screen === 'welcome' || screen === 'welcome2', welcome28 = screen === 'welcome2' ? (s.welcome28 || s.welcome20 || {}) : (s.welcome20 || {}); (0, management_v25_js_1.updateManagement25)(s, projector, screen === 'welcome2' ? 'welcome' : screen, { esc, pic }); if (screen === 'live' && audioLast !== null && (ae === null || ae === void 0 ? void 0 : ae.id) && ae.id !== audioLast) {
    (0, entry_v31_js_v_36_1.stopEntryMusic)();
    if (enabled && !localMuted) {
        if (ae.type === 'entry') {
            if (s.sound !== false && s.entrySound30 !== false && (projector ? s.entryWeb30 : s.entryObs30) !== false)
                (0, entry_v31_js_v_36_1.entryMusic)((0, entry_v31_js_v_36_1.entryConfig)(s, (0, entry_v31_js_v_36_1.chooseEntry)(s, ae, projector)), () => (0, sound_js_1.playSound)('entry', s), msg => { if (soundButton) {
                    soundButton.title = msg;
                    soundButton.dataset.entryAudio = msg;
                } });
        }
        else
            (0, sound_js_1.playSound)(ae.type, s);
    }
    if (ae.milestone && s.milestoneEnabled !== false) {
        flowers();
        if (enabled && !localMuted)
            (0, sound_js_1.playSound)('milestone', s);
    }
} audioLast = (ae === null || ae === void 0 ? void 0 : ae.id) || ''; if (screen !== 'welentry')
    (0, wel_v33_js_v_36_1.stopWel)(); if (screen !== 'live' && screen !== 'welentry' || l.visible === false)
    (0, entry_v31_js_v_36_1.stopEntryMusic)(); if (!isWelcome28)
    (0, welcome_v20_js_v_36_1.stopWelcome)(); if (!['teams', 'squad', 'showcase', 'players'].includes(screen))
    (0, hologram_v22_js_1.stopHolo)(); breakAudio((screen === 'break' && (projector || enabled) && s.sound !== false && s.breakMusic !== false) || (isWelcome28 && !!welcome28.music && enabled && s.sound !== false), isWelcome28 ? Object.assign(Object.assign({}, s), { breakUrl: welcome28.music }) : s); if (screen === 'break' && screenLast !== 'break' && enabled && !localMuted && s.sound !== false && s.voice !== false) {
    try {
        let u = new SpeechSynthesisUtterance('We will be right back');
        u.volume = ((_c = s.volume) !== null && _c !== void 0 ? _c : 80) / 100;
        speechSynthesis.speak(u);
    }
    catch (_s) { }
} screenLast = screen; if (screen !== 'break') {
    stopBreak14();
    (0, break_v24_js_v_25_1.stopBreak24)();
} $('stage').hidden = l.visible === false; $('lower').hidden = !p; $('lower').innerHTML = p ? `${playerPic(p)}<div><small>AGCC AUCTION 2027 · ${esc(l.status)}</small><h1>${esc(p.name)}</h1>${esc(p.category)} · BASE ${money(p.base)}</div>${bidCards(o)}` : ''; if (!projector && s.obsTheme === 'black' && p)
    $('lower').innerHTML = (0, hologram_v22_js_1.biddingHolo)(o); if (!projector && s.obsTheme === 'purple' && p)
    $('lower').innerHTML = (0, hologram_v22_js_1.ipl)(o); (0, broadcast_v23_js_1.renderV23)(o, projector, screen, { esc, pic, money, playerPic, stats, bidCards }); const lower26 = $('lower'); lower26.classList.toggle('live26', screen === 'live'); if (screen === 'live' && l.status === 'bidding' && l.team) {
    const leader26 = Object.values(o.teams || {}).find(x => x.id === l.team) || t;
    const special26 = lower26.querySelector('.iplrow21 aside:first-child,.duel22 .winner22');
    if (special26 && leader26) {
        special26.classList.add('activeBid26');
        special26.style.setProperty('--ring26', /^#[0-9a-f]{6}$/i.test(leader26.color || '') ? leader26.color : '#ffdc72');
    }
} const amount26 = lower26.querySelector('.amount19,.bidHolo22>strong,.iplrow21 section:nth-child(4) strong'); const key26 = JSON.stringify([p === null || p === void 0 ? void 0 : p.id, l.bid, l.team]); if (amount26 && screen === 'live' && l.status === 'bidding' && l.team && lower26.dataset.bid26 !== key26) {
    amount26.animate && amount26.animate([{ transform: 'scale(.94)', opacity: .75 }, { transform: 'scale(1)', opacity: 1 }], { duration: 300 });
} lower26.dataset.bid26 = key26; let list = Object.values(o.teams || {}).map(t => `${t.short}: ${money(t.purse)} (${t.count}/${t.limit})`).join('　 •　 '); let track = $('track'); if (track.dataset.list !== list) {
    track.dataset.list = list;
    track.textContent = list;
    track.className = '';
    if (track.scrollWidth > 1920) {
        track.textContent = list + '　 •　 ' + list + '　 •　 ';
        track.className = 'scroll';
    }
} if (screen !== 'showcase')
    stopShowcase(); let board = $('screenboard'); if (board) {
    board.style.background = '';
    if (!['teams', 'players'].includes(screen))
        (0, overview_v27_js_1.stopOverview27)(board);
    board.hidden = screen === 'live';
    $('stage').hidden = screen === 'camera' || (screen === 'live' && !projector && l.visible === false);
    if (screen === 'camera') {
        board.hidden = true;
        $('full').hidden = true;
        clearTimeout(timer);
        last = ((_d = l.event) === null || _d === void 0 ? void 0 : _d.id) || '';
        first = false;
        return;
    }
    if (!board.hidden) {
        if (screen === 'welentry') {
            (0, wel_v33_js_v_36_1.showWel)(board, Object.assign(Object.assign({}, s.wel33), { bottom: (_e = s.photo35) === null || _e === void 0 ? void 0 : _e.welentry }), () => enabled && !localMuted && s.sound !== false, msg => { if (soundButton) {
                soundButton.title = msg;
                soundButton.dataset.entryAudio = msg;
            } }, () => (0, sound_js_1.playSound)('entry', s));
            $('full').hidden = true;
            clearTimeout(timer);
            last = ((_f = l.event) === null || _f === void 0 ? void 0 : _f.id) || '';
            first = false;
            return;
        }
        if (isWelcome28) {
            (0, welcome_v20_js_v_36_1.welcomeArena)(board, Object.assign(Object.assign({}, o), { settings: Object.assign(Object.assign({}, s), { welcome20: Object.assign(Object.assign({}, welcome28), { shake29: (_g = welcome28.shake29) !== null && _g !== void 0 ? _g : !!((_j = (_h = s.video28) === null || _h === void 0 ? void 0 : _h[screen]) === null || _j === void 0 ? void 0 : _j.shake), bottom35: (_k = s.photo35) === null || _k === void 0 ? void 0 : _k[screen], carousel29: screen === 'welcome2' ? welcome28.carousel29 : undefined }) }) }));
            $('full').hidden = true;
            clearTimeout(timer);
            last = ((_l = l.event) === null || _l === void 0 ? void 0 : _l.id) || '';
            first = false;
            return;
        }
        if (['teams', 'squad', 'showcase', 'players'].includes(screen)) {
            stopShowcase();
            if ((0, overview_v27_js_1.renderOverview27)(board, o, screen, projector, { esc, pic, money })) {
                (0, hologram_v22_js_1.stopHolo)();
            }
            else {
                (0, hologram_v22_js_1.holo)(board, o, screen, projector ? 'screen' : 'obsScreen');
                if (!projector && ['teams', 'players'].includes(screen)) {
                    board.style.background = 'transparent';
                    const arena = board.querySelector('.arena21');
                    if (arena)
                        arena.style.display = 'none';
                }
            }
            $('full').hidden = true;
            clearTimeout(timer);
            last = ((_m = l.event) === null || _m === void 0 ? void 0 : _m.id) || '';
            first = false;
            return;
        }
        let rows = ['teams', 'budget', 'squad'].includes(screen) ? Object.values(o.teams || {}).map(t => `<article>${pic(t.logo)}<h3>${esc(t.name)}</h3>${money(t.purse)} · ${t.count}/${t.limit}${screen === 'squad' ? '<p>' + Object.values(o.roster || {}).filter(p => p.status === 'sold' && p.team === t.name).map(p => esc(p.name) + ' · ' + money(p.price)).join('<br>') + '</p>' : ''}</article>`) : ['players', 'results'].includes(screen) ? Object.values(o.roster || {}).filter(p => screen !== 'results' || p.status === 'sold').map(p => `<article>${playerPic(p)}<h3>${esc(p.name)}</h3>${esc(p.category)} · ${esc(p.status)}<br>${esc(p.team)} ${money(p.price || p.base)}</article>`) : [];
        board.innerHTML = screen === 'break' ? '<div class=breakcenter><small>' + esc(o.title || 'AGCC AUCTION') + '</small><h1>' + esc(s.breakTitle || 'BREAK') + '</h1><p>' + esc(s.breakSubtitle || 'WE WILL BE RIGHT BACK') + '</p><div class=breakbars>' + Array.from({ length: 32 }, (_, i) => '<i style="animation-delay:' + i * .07 + 's"></i>').join('') + '</div><div class=breakticker><span>' + esc((_o = s.breakTicker) !== null && _o !== void 0 ? _o : 'AGCC AUCTION • WE WILL BE RIGHT BACK • ARATI GRAM CRICKET CARNIVAL') + '</span></div></div>' : '<h1>' + esc(screen === 'welcome' ? 'WELCOME TO AGCC AUCTION 2027' : screen === 'break' ? 'AUCTION BREAK' : screen.toUpperCase()) + '</h1>' + rows.join('');
        if (screen === 'break') {
            if (((_p = s.break24) === null || _p === void 0 ? void 0 : _p.theme) && s.break24.theme !== 'classic') {
                stopBreak14();
                (0, break_v24_js_v_25_1.renderBreak24)(board, o);
            }
            else {
                (0, break_v24_js_v_25_1.stopBreak24)();
                updateBreak14(s);
            }
        }
        $('full').hidden = true;
        clearTimeout(timer);
        last = ((_q = l.event) === null || _q === void 0 ? void 0 : _q.id) || '';
        first = false;
        return;
    }
} let e = l.event; if (first) {
    first = false;
    last = (e === null || e === void 0 ? void 0 : e.id) || '';
    return;
} if (!e || e.id === last)
    return; last = e.id; clearTimeout(timer); $('full').hidden = true; if (!p || !['entry', 'sold', 'unsold'].includes(e.type) || e.type === 'skip' || (e.type === 'entry' && (!s.entry || (projector ? s.entryWeb30 : s.entryObs30) === false)) || (e.type !== 'entry' && !s.result))
    return; let f = $('full'); f.className = e.type; f.style.setProperty('--team', /^#[0-9a-f]{6}$/i.test((t === null || t === void 0 ? void 0 : t.color) || '') ? t.color : '#d9b45d'); f.innerHTML = `${playerPic(p)}<div><p>AGCC AUCTION PRO 2027</p><h2>${e.type === 'entry' ? 'NEXT PLAYER' : esc(e.type.toUpperCase())}</h2><h1>${esc(p.name)}</h1><p>${esc(p.category)}</p><h2>${e.type === 'unsold' ? '' : money(e.type === 'entry' ? p.base : l.bid)}</h2><p>${e.type === 'sold' ? pic(t === null || t === void 0 ? void 0 : t.logo) + esc(t === null || t === void 0 ? void 0 : t.name) : e.type === 'entry' ? 'BASE PRICE' : ''}</p>${e.type === 'entry' ? stats(p) : ''}</div>`; if (e.type === 'sold')
    f.insertAdjacentHTML('beforeend', '<div class=confetti>' + Array.from({ length: 48 }, (_, i) => `<i style="left:${i * 137 % 100}%;animation-delay:${i % 9 / 5}s;background:${i % 2 ? '#ffd477' : 'var(--team)'}"></i>`).join('') + '</div>'); f.hidden = false; f.dataset.entry30 = e.id; const k = (0, entry_v31_js_v_36_1.chooseEntry)(s, e, projector), c = (0, entry_v31_js_v_36_1.entryConfig)(s, k); if (e.type === 'entry') {
    c.bottom = (_r = s.photo35) === null || _r === void 0 ? void 0 : _r.entry;
    f.dataset.shake31 = String(c.shake);
    if (k === 'holo')
        (0, entry_v31_js_v_36_1.goldenEntry30)(f, p, e.id, c);
    else if (k !== 'normal')
        (0, entry_v31_js_v_36_1.renderEntry)(f, p, k, c);
} timer = setTimeout(() => { f.hidden = true; (0, entry_v31_js_v_36_1.stopEntryMusic)(); }, 1000 * (e.type === 'entry' ? c.duration : s.resultDuration || 6)); }
let breakTimer14, breakIndex14 = 0, breakKey14 = '', memberTimer14, memberKey14 = '', memberIndex14 = 0;
function stopBreak14() { clearInterval(breakTimer14); breakTimer14 = null; breakKey14 = ''; breakIndex14 = 0; }
function updateBreak14(s) { let photos = Object.values(s.breakPhotos || {}).filter(x => pic(x)), key = JSON.stringify([photos, s.breakPhotoOn, s.breakPhotoInterval, s.breakPhotoEffect]); let center = document.querySelector('.breakcenter'), ticker = center === null || center === void 0 ? void 0 : center.querySelector('.breakticker span'); if (ticker)
    ticker.style.animationDuration = Math.max(5, Math.min(60, +s.breakSpeed || 20)) + 's'; if (!center)
    return; if (!photos.length || s.breakPhotoOn === false) {
    stopBreak14();
    return;
} center.classList.add('withPhoto14'); let box = document.createElement('div'); box.id = 'breakPhoto14'; center.prepend(box); function paint() { let el = $('breakPhoto14'); if (el) {
    el.innerHTML = pic(photos[breakIndex14 % photos.length]);
    el.firstElementChild.className = 'photoEffect14 ' + (['flip', 'slide', 'fade', 'zoom'].includes(s.breakPhotoEffect) ? s.breakPhotoEffect : 'flip');
} } if (key !== breakKey14) {
    stopBreak14();
    breakKey14 = key;
    breakTimer14 = setInterval(() => { breakIndex14++; paint(); }, 1000 * Math.max(3, +s.breakPhotoInterval || 5));
} paint(); }
function updateMember(s, projector) { var _a; let on = projector ? s.memberOn : s.memberObs; let members = Object.values(s.members || {}).filter(m => m.name), key = JSON.stringify([on, members, s.memberInterval]); if (key === memberKey14)
    return; memberKey14 = key; clearInterval(memberTimer14); memberIndex14 = 0; (_a = $('management14')) === null || _a === void 0 ? void 0 : _a.remove(); if (on === false || !members.length)
    return; let box = document.createElement('div'); box.id = 'management14'; $('stage').append(box); function paint() { let m = members[memberIndex14 % members.length]; box.innerHTML = pic(m.photo) + '<div><b>' + esc(m.name) + '</b><small>' + esc(m.role) + '</small></div>'; } paint(); memberTimer14 = setInterval(() => { memberIndex14++; paint(); }, 1000 * Math.max(5, +s.memberInterval || 10)); }
const management_v25_js_1 = require("./management-v25.js");
window.agPoll(draw, config_js_1.config.databaseURL);

};
try{require("overlay-v19")}catch(e){window.agStatus("Startup error: "+e.message)} })();