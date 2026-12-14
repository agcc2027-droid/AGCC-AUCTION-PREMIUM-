var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
(function () {
    var modules = {}, cache = {};
    function require(n) { n = n.replace(/^\.\//, "").replace(/\.js.*$/, ""); if (cache[n])
        return cache[n].exports; var m = cache[n] = { exports: {} }; modules[n](m, m.exports, require); return m.exports; }
    modules["config"] = function (module, exports, require) {
        "use strict";
        Object.defineProperty(exports, "__esModule", { value: true });
        exports.config = void 0;
        exports.config = { apiKey: 'AIzaSyAg-rkNLBJnSbG36uJoPu2XyCg_vwlanHs', authDomain: 'agcc-auction-database.firebaseapp.com', databaseURL: 'https://agcc-auction-database-default-rtdb.firebaseio.com', projectId: 'agcc-auction-database', appId: '1:833221986294:web:f9d446048a607fd28d29d7' };
    };
    modules["sound"] = function (module, exports, require) {
        "use strict";
        Object.defineProperty(exports, "__esModule", { value: true });
        exports.unlockSound = unlockSound;
        exports.playSound = playSound;
        var ctx;
        function unlockSound() {
            try {
                ctx || (ctx = new (window.AudioContext || window.webkitAudioContext)());
                if (ctx.state === 'suspended')
                    ctx.resume().catch(function () { });
            }
            catch (_a) { }
        }
        function playSound(type, s) {
            if (s === void 0) { s = {}; }
            var _a, _b;
            if (s.sound === false)
                return;
            var v = (type === 'milestone' ? ((_a = s.milestoneVolume) !== null && _a !== void 0 ? _a : 80) : ((_b = s.volume) !== null && _b !== void 0 ? _b : 80)) / 100;
            if (!v)
                return;
            unlockSound();
            if (['sold', 'unsold'].includes(type) && s.voice !== false) {
                var a = new Audio(new URL('assets/sounds/' + type + '.mp3', document.baseURI));
                a.volume = v;
                a.play().catch(function () { });
            }
            if (!ctx)
                return;
            var now = ctx.currentTime;
            function tone(f, t, d, g) {
                if (g === void 0) { g = .12; }
                var o = ctx.createOscillator(), a = ctx.createGain();
                o.frequency.value = f;
                a.gain.setValueAtTime(g * v, now + t);
                a.gain.exponentialRampToValueAtTime(.001, now + t + d);
                o.connect(a).connect(ctx.destination);
                o.start(now + t);
                o.stop(now + t + d);
            }
            if (type === 'milestone') {
                var b = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate), d = b.getChannelData(0);
                for (var i = 0; i < d.length; i++) {
                    var t = i / ctx.sampleRate;
                    d[i] = (Math.random() * 2 - 1) * Math.exp(-((t * 7) % 1) * 12) * (1 - t / 3);
                }
                var a = ctx.createBufferSource(), g = ctx.createGain();
                a.buffer = b;
                g.gain.value = .55 * v;
                a.connect(g).connect(ctx.destination);
                a.start();
            }
            if (type === 'bid' && s.bidSound !== false)
                tone(880, 0, .12);
            if (type === 'entry' && s.entrySound !== false)
                [220, 330, 440, 660].forEach(function (f, i) { return tone(f, i * .18, .45); });
            if (type === 'sold' && s.celebrate !== false) {
                [523, 659, 784, 1047].forEach(function (f, i) { return tone(f, .5 + i * .16, .7); });
                var b = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate), d = b.getChannelData(0);
                for (var i = 0; i < d.length; i++)
                    d[i] = (Math.random() * 2 - 1) * (.2 + .8 * Math.pow(Math.sin(i / ctx.sampleRate * 47), 8)) * (1 - i / d.length);
                var src = ctx.createBufferSource(), g = ctx.createGain(), filter = ctx.createBiquadFilter();
                filter.type = 'bandpass';
                filter.frequency.value = 1300;
                src.buffer = b;
                g.gain.value = .22 * v;
                src.connect(filter).connect(g).connect(ctx.destination);
                src.start(now + .4);
            }
            if (type === 'unsold')
                tone(220, .4, .35);
            if (type === 'welcome' || type === 'break')
                [330, 440, 550].forEach(function (f, i) { return tone(f, i * .3, .7); });
        }
    };
    modules["entry-v31"] = function (module, exports, require) {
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
        function chooseEntry(s, e, projector) { var k = s[projector ? 'entryWebEffect31' : 'entryObsEffect31']; return exports.entryKeys.includes(k) ? k : (e === null || e === void 0 ? void 0 : e.effect31) || s.entryEffect30 || 'normal'; }
        var audio, timeout, fadeTimer, notify, deadline = 0;
        function stopEntryMusic() {
            clearTimeout(timeout);
            clearInterval(fadeTimer);
            if (audio) {
                audio.pause();
                audio = null;
            }
            deadline = 0;
            notify = null;
        }
        function retryEntryMusic() {
            if (!audio || Date.now() >= deadline || !audio.paused)
                return;
            var a = audio;
            a.play().then(function () {
                if (audio === a)
                    notify === null || notify === void 0 ? void 0 : notify('Playing');
            }).catch(function (e) {
                if (audio === a)
                    notify === null || notify === void 0 ? void 0 : notify(e.name === 'NotAllowedError' ? 'Tap sound to enable audio' : 'Audio failed: ' + e.name);
            });
        }
        function entryMusic(c, fallback, status) {
            stopEntryMusic();
            if (c.music === 'off')
                return;
            if (c.music !== 'custom') {
                fallback === null || fallback === void 0 ? void 0 : fallback();
                return;
            }
            try {
                var u = new URL(c.url, location.href);
                if (u.protocol !== 'https:')
                    throw Error('HTTPS required');
                var a_1 = audio = new Audio(u.href);
                notify = status;
                deadline = Date.now() + c.duration * 1000;
                a_1.volume = Math.max(0, Math.min(1, c.volume / 100));
                a_1.onerror = function () {
                    if (audio === a_1)
                        notify === null || notify === void 0 ? void 0 : notify('Audio URL unavailable or unsupported');
                };
                retryEntryMusic();
                timeout = setTimeout(stopEntryMusic, c.duration * 1000);
                if (c.fade)
                    fadeTimer = setInterval(function () {
                        if (audio === a_1)
                            a_1.volume = Math.max(0, Math.min(1, c.volume / 100 * Math.min(1, (deadline - Date.now()) / 1000)));
                    }, 50);
            }
            catch (e) {
                status === null || status === void 0 ? void 0 : status('Invalid audio URL');
            }
        }
        function renderEntry(f, p, k, c) {
            if (k === 'bullet' || k === 'fire')
                return cinematic36(f, p, c, k);
            var canvas = document.createElement('canvas');
            canvas.width = 1280;
            canvas.height = 720;
            canvas.style.cssText = 'width:100%;height:100%;object-fit:contain;display:block';
            f.replaceChildren(canvas);
            var x = canvas.getContext('2d'), img = new Image();
            try {
                var u = new URL(p.photo);
                if (u.protocol === 'https:')
                    img.src = u.href;
            }
            catch (_a) { }
            var start = performance.now(), color = { thunder: '#79baff', fire: '#ff7028', scanner: '#39ffbc', portal: '#a77aff', royal: '#ffd36b', stadium: '#e4f3ff', glass: '#a6edff', cyber: '#ff39c9', holo: '#ffd36b', normal: '#ffd36b' }[k] || '#ffd36b';
            function frame(now) {
                if (!canvas.isConnected || f.hidden)
                    return;
                var t = Math.min(1, (now - start) / (c.duration * 1000)), r = Math.min(1, Math.max(0, (t - .18) * 2.5));
                x.fillStyle = '#050a10';
                x.fillRect(0, 0, 1280, 720);
                var g = x.createRadialGradient(640, 330, 0, 640, 330, 650);
                g.addColorStop(0, color + '55');
                g.addColorStop(1, '#050a10');
                x.fillStyle = g;
                x.fillRect(0, 0, 1280, 720);
                x.save();
                if (c.shake && t > .4 && t < .46)
                    x.translate(Math.sin(t * 1500) * 8, Math.cos(t * 1200) * 5);
                x.strokeStyle = color;
                x.fillStyle = color;
                x.shadowColor = color;
                x.shadowBlur = 15;
                for (var i = 0; i < 90; i++) {
                    var a = i * 2.399, rad = 70 + (i * 37 % 300), v = (i * .137 + t * 2) % 1;
                    switch (k) {
                        case 'thunder':
                            if (i < 12) {
                                x.beginPath();
                                x.moveTo(i * 116, 0);
                                for (var j = 1; j < 9; j++)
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
                            var d = rad * (1 + t * 3);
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
                }
                x.globalAlpha = r;
                x.shadowBlur = 0;
                if (img.complete && img.naturalWidth) {
                    var scale = Math.min(540 / img.naturalWidth, 480 / img.naturalHeight);
                    var w = img.naturalWidth * scale, h = img.naturalHeight * scale;
                    photo35(x, img, 640 - w / 2, 60 + (480 - h) / 2, w, h, c.bottom);
                }
                else {
                    x.fillStyle = color;
                    x.font = 'bold 120px system-ui';
                    x.textAlign = 'center';
                    x.fillText((p.name || 'P').slice(0, 2).toUpperCase(), 640, 330);
                }
                x.globalAlpha = Math.max(0, Math.min(1, (t - .78) * 5));
                x.textAlign = 'center';
                x.fillStyle = color;
                x.font = 'bold 24px system-ui';
                x.fillText('AGCC 2027 • AUCTION', 640, 580);
                x.fillStyle = 'white';
                x.font = 'bold 48px system-ui';
                x.fillText((p.name || 'PLAYER').toUpperCase(), 640, 640, 1150);
                x.font = '24px system-ui';
                x.fillText([p.role || p.category, p.village].filter(Boolean).join(' • ').toUpperCase(), 640, 680, 1150);
                x.restore();
                if (t < 1)
                    requestAnimationFrame(frame);
            }
            requestAnimationFrame(frame);
        }
        function goldenEntry30(f, p, eventId, cfg) {
            if (cfg === void 0) { cfg = { duration: 7, shake: true }; }
            var c = document.createElement('canvas'), x = c.getContext('2d'), W = 1280, H = 720;
            c.width = W;
            c.height = H;
            c.style.cssText = 'width:100%;height:100%;object-fit:contain;display:block';
            var $ = function (id) { return ({ value: id === 'name' ? String(p.name || '') : String([p.role || p.category, p.village].filter(Boolean).join(' • ')), checked: false }); };
            var img = new Image(), pts = [], start = 0, raf = 0, ready = false;
            var tmp = document.createElement('canvas');
            tmp.width = W;
            tmp.height = H;
            var g = tmp.getContext('2d', { willReadFrequently: true });
            var seed = 1;
            function rnd() { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }
            function build() {
                g.clearRect(0, 0, W, H);
                var s = Math.min(650 / img.width, 510 / img.height), w = img.width * s, h = img.height * s;
                g.drawImage(img, (W - w) / 2, 55 + (510 - h) / 2, w, h);
                var d = g.getImageData(0, 0, W, H).data;
                pts = [];
                seed = 42;
                for (var yy = 50; yy < 570; yy += 4)
                    for (var xx = 300; xx < 980; xx += 4) {
                        var i = (yy * W + xx) * 4, l = (d[i] * .299 + d[i + 1] * .587 + d[i + 2] * .114) / 255;
                        if (d[i + 3] > 80 && l > .09 && rnd() < .35 + l * .65)
                            pts.push({ x: xx, y: yy, l: l, sx: W * rnd(), sy: 720 + rnd() * 260, r: rnd(), a: rnd() * 6.28 });
                    }
                ready = true;
                f.replaceChildren(c);
                run(false);
            }
            function clamp(v) { return Math.max(0, Math.min(1, v)); }
            function ease(v) { return 1 - Math.pow(1 - clamp(v), 3); }
            function draw(t) {
                x.fillStyle = '#030504';
                x.fillRect(0, 0, W, H);
                var glow = x.createRadialGradient(640, 350, 0, 640, 350, 490);
                glow.addColorStop(0, '#17332a');
                glow.addColorStop(1, '#030504');
                x.fillStyle = glow;
                x.fillRect(0, 0, W, H);
                x.save();
                if (f.dataset.shake31 !== 'false' && t > 4.5 && t < 4.8)
                    x.translate(Math.sin(t * 180) * 5, Math.cos(t * 130) * 3);
                x.globalCompositeOperation = 'lighter';
                for (var j = 0; j < 150; j++) {
                    var a = j * 2.399, px = 640 + Math.sin(a) * 610, py = 680 - ((j * 37 + t * 55) % 190);
                    x.fillStyle = "rgba(238,201,132,".concat(.15 + .3 * Math.pow(Math.sin(a + t), 2), ")");
                    x.fillRect(px, py, 2, 2);
                }
                for (var _i = 0, pts_1 = pts; _i < pts_1.length; _i++) {
                    var p_1 = pts_1[_i];
                    var k = ease((t - .3 - p_1.r * 1.8) / 2.5), px = p_1.sx + (p_1.x - p_1.sx) * k, py = p_1.sy + (p_1.y - p_1.sy) * k;
                    var flick = .65 + .35 * Math.sin(t * 9 + p_1.a);
                    var alpha = (.25 + .75 * p_1.l) * flick * clamp(t * 2) * (1 - clamp((t - 4.5) / 1.2));
                    x.fillStyle = "rgba(255,".concat(Math.round(180 + 65 * p_1.l), ",").concat(Math.round(105 + 145 * p_1.l), ",").concat(alpha, ")");
                    var len = (1 - k) * 32 + 2 + (t < 4.5 ? Math.max(0, Math.sin(p_1.a + t * 4)) * 13 : 0);
                    x.fillRect(px, py, 1.7, len);
                }
                x.globalCompositeOperation = 'source-over';
                if (t > 4.5) {
                    x.globalAlpha = ease((t - 4.5) / 1.2);
                    photo35(x, tmp, 0, 0, W, H, cfg.bottom, 55 + (510 - img.height * Math.min(650 / img.width, 510 / img.height)) / 2 + img.height * Math.min(650 / img.width, 510 / img.height));
                    x.globalAlpha = 1;
                }
                if (t > 2 && t < 4.6) {
                    var y = 570 - (t - 2) / 2.6 * 520;
                    var scan = x.createLinearGradient(0, y - 20, 0, y + 20);
                    scan.addColorStop(0, 'transparent');
                    scan.addColorStop(.5, 'rgba(255,220,145,.28)');
                    scan.addColorStop(1, 'transparent');
                    x.fillStyle = scan;
                    x.fillRect(310, y - 20, 660, 40);
                }
                x.globalAlpha = ease((t - 5.9) / .8);
                x.textAlign = 'center';
                x.fillStyle = '#e9c77d';
                x.font = 'bold 23px system-ui';
                x.fillText('AGCC 2027  •  AUCTION', 640, 600);
                x.fillStyle = '#fff';
                x.font = 'bold 48px system-ui';
                x.fillText($('name').value.toUpperCase(), 640, 655, 1150);
                x.font = '22px system-ui';
                x.fillStyle = '#a8d9c4';
                x.fillText($('role').value.toUpperCase(), 640, 690, 1100);
                x.restore();
                if (t > 4.5 && t < 4.75) {
                    x.fillStyle = "rgba(255,230,180,".concat(.28 * (1 - (t - 4.5) / .25), ")");
                    x.fillRect(0, 0, W, H);
                }
            }
            function run(audio) {
                if (audio === void 0) { audio = true; }
                if (!ready)
                    return;
                cancelAnimationFrame(raf);
                start = performance.now();
                if (audio && $('sound').checked) {
                    try {
                        var ac_1 = new AudioContext(), o = ac_1.createOscillator(), v = ac_1.createGain();
                        o.type = 'sine';
                        o.frequency.setValueAtTime(95, ac_1.currentTime);
                        o.frequency.exponentialRampToValueAtTime(35, ac_1.currentTime + 1.8);
                        v.gain.setValueAtTime(.25, ac_1.currentTime);
                        v.gain.exponentialRampToValueAtTime(.001, ac_1.currentTime + 2);
                        o.connect(v).connect(ac_1.destination);
                        o.start();
                        o.stop(ac_1.currentTime + 2);
                        o.onended = function () { return ac_1.close(); };
                    }
                    catch (e) { }
                }
                function frame(now) {
                    if (!c.isConnected || f.hidden)
                        return;
                    var t = Math.min(7, (now - start) / 1000 * 7 / cfg.duration);
                    draw(t);
                    if (t < 7 && c.isConnected && !f.hidden)
                        raf = requestAnimationFrame(frame);
                }
                raf = requestAnimationFrame(frame);
            }
            if (!p.photo)
                return;
            try {
                var u = new URL(p.photo);
                if (u.protocol !== 'https:')
                    return;
                img.crossOrigin = 'anonymous';
                img.onload = function () {
                    if (f.hidden || f.dataset.entry30 !== eventId)
                        return;
                    try {
                        build();
                    }
                    catch (e) {
                        console.warn('Entry photo fallback', e);
                    }
                };
                img.src = u.href;
            }
            catch (e) { }
        }
        var photoCache36 = new WeakMap();
        function photo35(x, img, a, b, w, h, style, edge) {
            if (style === void 0) { style = 'particles'; }
            if (edge === void 0) { edge = b + h; }
            if (style === 'original') {
                x.drawImage(img, a, b, w, h);
                return;
            }
            var key = [w, h, style, edge - b].join(':');
            var cache = photoCache36.get(img);
            if (!cache || cache.key !== key) {
                var z = document.createElement('canvas');
                z.width = Math.ceil(w);
                z.height = Math.ceil(h);
                var g = z.getContext('2d');
                g.drawImage(img, 0, 0, w, h);
                var left = 0, right = w, bot = edge - b;
                try {
                    var d = g.getImageData(0, 0, z.width, z.height).data;
                    var found = false;
                    for (var y = z.height - 1; y >= 0 && !found; y--)
                        for (var j = 0; j < z.width; j++)
                            if (d[(y * z.width + j) * 4 + 3] > 90) {
                                bot = y + 1;
                                found = true;
                                break;
                            }
                    left = z.width;
                    right = 0;
                    for (var y = Math.max(0, Math.floor(bot - 30)); y < bot; y++)
                        for (var j = 0; j < z.width; j++)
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
                var depth = Math.max(8, Math.min(65, h * .15));
                g.globalCompositeOperation = 'destination-in';
                var fade = g.createLinearGradient(0, Math.max(0, bot - depth), 0, bot);
                fade.addColorStop(0, 'white');
                fade.addColorStop(1, 'transparent');
                g.fillStyle = fade;
                g.fillRect(0, 0, w, h);
                cache = { key: key, z: z, bot: bot, left: left, right: right };
                if (img.tagName !== 'CANVAS' || img.width === 1280)
                    photoCache36.set(img, cache);
            }
            x.drawImage(cache.z, a, b);
            if (style === 'fade')
                return;
            var cx = a + (cache.left + cache.right) / 2, cy = b + cache.bot - 8, rad = Math.max(12, (cache.right - cache.left) / 2);
            x.save();
            x.translate(cx, cy);
            x.scale(1, .22);
            var glow = x.createRadialGradient(0, 0, 0, 0, 0, rad);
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
                for (var i = 0; i < 3; i++) {
                    x.beginPath();
                    x.ellipse(cx, cy + i * 3, Math.max(2, rad - i * 8), Math.max(2, rad * .08), 0, 0, 7);
                    x.stroke();
                }
            }
            else if (style === 'particles') {
                x.fillStyle = '#efcb78';
                for (var i = 0; i < 65; i++) {
                    var v = Math.sin(i * 73.1);
                    x.globalAlpha = .2 + .5 * Math.abs(v);
                    x.fillRect(cx + Math.sin(i * 2.4) * rad * .9, cy + v * rad * .12, 1 + i % 2, 2);
                }
            }
            x.restore();
        }
        function cinematic36(f, p, c, k) {
            var cv = document.createElement('canvas');
            cv.width = 1280;
            cv.height = 720;
            cv.style.cssText = 'width:100%;height:100%;object-fit:contain;display:block';
            f.replaceChildren(cv);
            var x = cv.getContext('2d'), raw = new Image(), im = new Image();
            var rect = [390, 55, 500, 510], dots = [], start = performance.now();
            function size(i) { var q = Math.min(650 / i.width, 510 / i.height); return [640 - i.width * q / 2, 55 + (510 - i.height * q) / 2, i.width * q, i.height * q]; }
            raw.onload = function () { return rect = size(raw); };
            im.crossOrigin = 'anonymous';
            im.onload = function () {
                var z = document.createElement('canvas');
                z.width = 1280;
                z.height = 720;
                var g = z.getContext('2d');
                g.drawImage.apply(g, __spreadArray([im], size(im), false));
                try {
                    var d = g.getImageData(0, 0, 1280, 720).data;
                    for (var y = 4; y < 716; y += 4)
                        for (var a = 4; a < 1276; a += 4) {
                            var i = (y * 1280 + a) * 4 + 3;
                            if (d[i] > 100 && (d[i - 16] < 80 || d[i + 16] < 80 || d[i - 20480] < 80 || d[i + 20480] < 80))
                                dots.push([a, y]);
                        }
                }
                catch (_a) { }
            };
            if (p.photo) {
                raw.src = p.photo;
                im.src = p.photo;
            }
            function frame(n) {
                if (!cv.isConnected || f.hidden)
                    return;
                var t = Math.min(1, (n - start) / (Math.max(1, c.duration || 9) * 1000)), fade = Math.max(0, Math.min(1, (.79 - t) / .16));
                x.fillStyle = '#050b09';
                x.fillRect(0, 0, 1280, 720);
                x.save();
                if (c.shake && t > .62 && t < .69)
                    x.translate(Math.sin(t * 1900) * 7, Math.cos(t * 1300) * 4);
                if (k === 'bullet') {
                    var points = dots.length ? dots : Array.from({ length: 180 }, function (_, i) { return [640 + Math.sin(i / 180 * 6.283) * 190, 300 + Math.cos(i / 180 * 6.283) * 235]; });
                    var count = Math.floor(points.length * Math.min(1, t / .62));
                    x.globalAlpha = fade;
                    x.fillStyle = '#ffd584';
                    for (var i = 0; i < count; i++) {
                        var _t = points[i], a = _t[0], b = _t[1];
                        x.fillRect(a, b, 2, 2);
                    }
                    if (t < .62)
                        for (var j = 0; j < 7; j++) {
                            var v = (t * 20 + j * .137) % 1, idx = Math.min(points.length - 1, Math.floor((t * 1.6 + j * .015) * points.length)), _u = points[idx], a = _u[0], b = _u[1], dx = (j % 2 ? 1 : -1) * 650, dy = -180;
                            var px = a + dx * (1 - v), py = b + dy * (1 - v);
                            x.strokeStyle = '#ffcf80';
                            x.lineWidth = 2;
                            x.beginPath();
                            x.moveTo(px + dx * .12, py + dy * .12);
                            x.lineTo(px, py);
                            x.stroke();
                            if (v > .82) {
                                for (var h = 0; h < 9; h++) {
                                    var ang = h * 2.399, dist = (v - .82) * 180;
                                    x.fillRect(a + Math.cos(ang) * dist, b + Math.sin(ang) * dist, 2, 2);
                                }
                            }
                        }
                }
                else {
                    x.globalCompositeOperation = 'lighter';
                    for (var i = 0; i < 65; i++) {
                        var v = (t * 3 + i * .137) % 1, px = 640 + Math.sin(i * 2.399 + t * 9) * 230 * (1 - v * .6), py = 550 - v * 440, rr = 18 + v * 55;
                        var g = x.createRadialGradient(px, py, 0, px, py, rr);
                        g.addColorStop(0, 'rgba(255,230,135,' + (.5 * fade * (1 - v)) + ')');
                        g.addColorStop(.35, 'rgba(255,95,10,' + (.45 * fade * (1 - v)) + ')');
                        g.addColorStop(1, 'transparent');
                        x.fillStyle = g;
                        x.beginPath();
                        x.ellipse(px, py, rr * .55, rr * 1.5, Math.sin(i) * .2, 0, 7);
                        x.fill();
                    }
                    x.globalCompositeOperation = 'source-over';
                }
                x.globalAlpha = Math.max(0, Math.min(1, (t - .60) / .16));
                if (raw.naturalWidth)
                    photo35.apply(void 0, __spreadArray(__spreadArray([x, raw], rect, false), [c.bottom], false));
                x.globalAlpha = Math.max(0, Math.min(1, (t - .81) / .15));
                x.textAlign = 'center';
                x.fillStyle = '#eac575';
                x.font = 'bold 24px system-ui';
                x.fillText('AGCC 2027', 640, 600);
                x.fillStyle = 'white';
                x.font = 'bold 48px system-ui';
                x.fillText(p.name || '', 640, 655, 1150);
                x.font = '24px system-ui';
                x.fillText(p.role || p.title || '', 640, 690, 1150);
                x.restore();
                if (t < 1)
                    requestAnimationFrame(frame);
            }
            requestAnimationFrame(frame);
        }
    };
    modules["wel-v33"] = function (module, exports, require) {
        "use strict";
        Object.defineProperty(exports, "__esModule", { value: true });
        exports.labels = void 0;
        exports.stopWel = stopWel;
        exports.showWel = showWel;
        var entry_v31_js_v_36_1 = require("./entry-v31.js?v=36");
        exports.labels = ['Normal Entry', 'Golden Hologram', 'Thunder Strike', 'Fire Explosion', 'Digital Scanner', '3D Energy Portal', 'Royal Gold Entry', 'Stadium Superstar', 'Glass Shatter', 'Neon Cyber Entry', 'Bullet Impact Hologram'];
        var timer, signature = '', host, seq = 0;
        function stopWel() {
            clearTimeout(timer);
            if (host) {
                host.replaceChildren();
                host.style.padding = '';
                host = null;
                (0, entry_v31_js_v_36_1.stopEntryMusic)();
            }
            signature = '';
        }
        function showWel(board, q, allowAudio, status, defaultSound) {
            var key = JSON.stringify(q);
            if (host === board && signature === key)
                return;
            stopWel();
            host = board;
            signature = key;
            board.style.padding = '0';
            var items = Object.values(q.items || {}), i = Math.min(q.index || 0, Math.max(0, items.length - 1));
            function play() {
                var _a, _b, _c, _d, _e, _f;
                if (!items.length) {
                    board.textContent = 'WEL-BREAK-ENTRY • Add an entry';
                    return;
                }
                var p = Object.assign({}, items[i]);
                if (q.common36)
                    p.effect = q.effect36 || 'holo';
                var c = { duration: p.duration || 7, shake: p.shake !== false, bottom: q.bottom36 || q.bottom, music: ((_a = q.music) !== null && _a !== void 0 ? _a : (_b = items.find(function (p) { return p.music; })) === null || _b === void 0 ? void 0 : _b.music) ? 'custom' : 'default', url: (_e = (_c = q.music) !== null && _c !== void 0 ? _c : (_d = items.find(function (p) { return p.music; })) === null || _d === void 0 ? void 0 : _d.music) !== null && _e !== void 0 ? _e : '', volume: 80, fade: true };
                board.dataset.entry30 = 'wel' + (++seq);
                board.dataset.shake31 = String(c.shake);
                (0, entry_v31_js_v_36_1.renderEntry)(board, Object.assign(Object.assign({}, p), { role: p.title }), p.effect || 'holo', c);
                if (p.effect === 'holo' || !p.effect)
                    (0, entry_v31_js_v_36_1.goldenEntry30)(board, Object.assign(Object.assign({}, p), { role: p.title }), board.dataset.entry30, c);
                if (allowAudio())
                    (0, entry_v31_js_v_36_1.entryMusic)(c, defaultSound, status);
                if (q.paused || q.mode === 'manual')
                    return;
                timer = setTimeout(function () {
                    if (q.mode === 'random' && items.length > 1)
                        i = (i + 1 + Math.floor(Math.random() * (items.length - 1))) % items.length;
                    else if (i + 1 < items.length)
                        i++;
                    else if (q.loop !== false)
                        i = 0;
                    else
                        return;
                    play();
                }, 1000 * (c.duration + ((_f = p.hold) !== null && _f !== void 0 ? _f : 5)));
            }
            play();
        }
    };
    modules["overview-v27"] = function (module, exports, require) {
        "use strict";
        Object.defineProperty(exports, "__esModule", { value: true });
        exports.setupOverview27 = setupOverview27;
        exports.stopOverview27 = stopOverview27;
        exports.renderOverview27 = renderOverview27;
        var teamNames = ['Original Classic', 'Neon Hologram', 'IPL Professional', 'Royal Gold 3D', 'Colorful Sports Arena'];
        var playerNames = ['Original Classic', '3D Hologram Player', 'IPL Player Profile', 'Premium Player ID Card', 'Colorful Player Showcase'];
        function setupOverview27(_t) {
            var _this = this;
            var get = _t.get, save = _t.save, ready = _t.ready;
            var $ = function (id) { return document.getElementById(id); };
            var d = $('overviewDialog27');
            $('overviewOpen27').onclick = function () {
                var _a;
                if (!ready())
                    return alert('Open tournament first');
                var cfg = ((_a = get().settings) === null || _a === void 0 ? void 0 : _a.overview27) || {};
                $('navmenu').hidden = true;
                $('menubutton').setAttribute('aria-expanded', 'false');
                $('overviewFields27').innerHTML = ['projector', 'obs'].map(function (k) { var a = cfg[k] || {}; return "<fieldset data-output=\"".concat(k, "\"><legend>").concat(k === 'obs' ? 'OBS Overlay · Transparent' : 'Live Web View · Full Screen', "</legend>").concat([['teams', teamNames], ['players', playerNames]].map(function (_t) {
                    var key = _t[0], names = _t[1];
                    return "<label>".concat(key === 'teams' ? 'Team' : 'Player', " Overview<select data-key=\"").concat(key, "\">").concat(names.map(function (n, i) { return "<option value=\"".concat(i, "\" ").concat(Number(a[key] || 0) === i ? 'selected' : '', ">").concat(n, "</option>"); }).join(''), "</select></label>");
                }).join(''), "<label>Player filter<select data-key=\"filter\">").concat(['all', 'sold', 'unsold', 'pending', 'team'].map(function (x) { return "<option ".concat(a.filter === x ? 'selected' : '', ">").concat(x, "</option>"); }).join(''), "</select></label><label>Team<select data-key=\"team\"></select></label><label>Page rotation seconds<input type=\"number\" data-key=\"interval\" min=\"3\" max=\"60\" value=\"").concat(Math.max(3, Math.min(60, +a.interval || 8)), "\"></label><label><input type=\"checkbox\" data-key=\"auto\" ").concat(a.auto !== false ? 'checked' : '', "> Auto rotation</label><label>Manual page (1 onwards)<input type=\"number\" data-key=\"page\" min=\"1\" value=\"").concat(Math.max(1, Math.floor(+a.page || 1)), "\"></label></fieldset>"); }).join('');
                d.querySelectorAll('[data-output]').forEach(function (f) {
                    var _a, _b;
                    var select = f.querySelector('[data-key=team]');
                    for (var _i = 0, _t = Object.entries(get().teams || {}); _i < _t.length; _i++) {
                        var _u = _t[_i], id = _u[0], t = _u[1];
                        select.add(new Option(t.name, id));
                    }
                    select.value = ((_a = cfg[f.dataset.output]) === null || _a === void 0 ? void 0 : _a.team) || ((_b = select.options[0]) === null || _b === void 0 ? void 0 : _b.value) || '';
                });
                d.showModal();
            };
            $('overviewClose27').onclick = function () { return d.close(); };
            $('overviewSave27').onclick = function () { return __awaiter(_this, void 0, void 0, function () {
                var cfg;
                return __generator(this, function (_t) {
                    switch (_t.label) {
                        case 0:
                            cfg = {};
                            d.querySelectorAll('[data-output]').forEach(function (f) { var a = {}; f.querySelectorAll('[data-key]').forEach(function (x) { return a[x.dataset.key] = x.type === 'checkbox' ? x.checked : x.type === 'number' ? Math.max(1, Math.floor(+x.value || 1)) : x.value; }); a.interval = Math.max(3, Math.min(60, a.interval)); cfg[f.dataset.output] = a; });
                            return [4 /*yield*/, save(function (s) { s.settings.overview27 = cfg; })];
                        case 1:
                            if (_t.sent())
                                d.close();
                            return [2 /*return*/];
                    }
                });
            }); };
        }
        var active = null;
        function stopOverview27(board) {
            if (active) {
                clearInterval(active.timer);
                active = null;
            }
            if (board) {
                board.classList.remove('overview27', 'overviewObs27');
                delete board.dataset.overview27;
            }
        }
        function renderOverview27(board, o, screen, projector, helpers) {
            var _a, _b;
            var a = ((_b = (_a = o.settings) === null || _a === void 0 ? void 0 : _a.overview27) === null || _b === void 0 ? void 0 : _b[projector ? 'projector' : 'obs']) || {}, theme = Math.max(0, Math.min(4, Number(a[screen]) || 0));
            if (!['teams', 'players'].includes(screen)) {
                stopOverview27(board);
                return false;
            }
            if (theme === 0) {
                stopOverview27(board);
                return false;
            }
            var key = JSON.stringify([screen, projector, a]);
            if ((active === null || active === void 0 ? void 0 : active.key) !== key) {
                stopOverview27(board);
                active = { key: key, tick: Math.max(0, (+a.page || 1) - 1), o: o, board: board, screen: screen, projector: projector, a: a, theme: theme, helpers: helpers };
                if (a.auto !== false)
                    active.timer = setInterval(function () {
                        if (active) {
                            active.tick++;
                            paint(active);
                        }
                    }, 1000 * Math.max(3, Math.min(60, +a.interval || 8)));
            }
            active.o = o;
            paint(active);
            return true;
        }
        function paint(x) {
            var board = x.board, o = x.o, screen = x.screen, projector = x.projector, a = x.a, theme = x.theme, _t = x.helpers, esc = _t.esc, pic = _t.pic, money = _t.money;
            var teams = Object.values(o.teams || {});
            var rows = screen === 'teams' ? teams : Object.values(o.roster || {}).filter(function (p) { return !a.filter || a.filter === 'all' || (a.filter === 'team' ? p.teamId === a.team : p.status === a.filter); });
            var size = screen === 'teams' ? (projector ? 8 : 4) : (projector ? 8 : 4), pages = Math.max(1, Math.ceil(rows.length / size)), page = x.tick % pages;
            var data = rows.slice(page * size, (page + 1) * size);
            board.classList.add('overview27');
            board.classList.toggle('overviewObs27', !projector);
            board.dataset.overview27 = String(theme);
            var html = "<div class=\"ovHead27\">".concat(screen === 'teams' ? 'TEAM OVERVIEW' : 'PLAYER OVERVIEW', " <small>").concat(page + 1, " / ").concat(pages, "</small></div><div class=\"ovGrid27 ").concat(screen === 'players' ? 'ovPlayers27' : '', "\">").concat(data.map(function (p, i) { var t = screen === 'teams' ? p : teams.find(function (t) { return t.id === p.teamId; }); var color = /^#[0-9a-f]{6}$/i.test((t === null || t === void 0 ? void 0 : t.color) || '') ? t.color : ['#7958df', '#087fc5', '#d83778', '#118c83'][i % 4]; return "<section class=\"ovCard27\" style=\"--team27:".concat(color, "\"><div class=\"ovPhoto27\">").concat(pic(screen === 'teams' ? p.logo : p.photo) || '<span>●</span>', "</div><h2>").concat(esc(p.name), "</h2>").concat(screen === 'teams' ? "<div>PLAYERS ".concat(esc(p.count), "/").concat(esc(p.limit), "</div><div>SPENT ").concat(money(Math.max(0, (+p.budget || 0) - (+p.purse || 0))), "</div><strong>").concat(money(p.purse), "</strong><small>REMAINING BUDGET \u00B7 MAX BID ").concat(money(p.maxBid), "</small>") : "<div>".concat(esc(p.role || p.category), " \u00B7 ").concat(esc(p.village), "</div><small>").concat(esc(p.statSeason || ''), " \u00B7 BASE ").concat(money(p.base), "</small><strong>").concat(esc((p.status || 'pending').toUpperCase())).concat(p.status === 'sold' ? ' · ' + money(p.price) : '', "</strong><small>").concat(pic(t === null || t === void 0 ? void 0 : t.logo), " ").concat(esc((t === null || t === void 0 ? void 0 : t.name) || p.team || ''), "</small>"), "</section>"); }).join('') || '<p>No matching records</p>', "</div>");
            if (board.dataset.ovHtml27 !== html || !board.querySelector('.ovGrid27')) {
                board.innerHTML = html;
                board.dataset.ovHtml27 = html;
            }
        }
    };
    modules["break-v24"] = function (module, exports, require) {
        "use strict";
        Object.defineProperty(exports, "__esModule", { value: true });
        exports.stopBreak24 = stopBreak24;
        exports.renderBreak24 = renderBreak24;
        var frame = 0, audio, lastBeep = -1;
        function stopBreak24() { cancelAnimationFrame(frame); frame = 0; lastBeep = -1; }
        var esc = function (s) { return String(s !== null && s !== void 0 ? s : '').replace(/[&<>"']/g, function (x) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[x]); }); }, pic = function (u) {
            try {
                return new URL(u).protocol === 'https:' ? "<img src=\"".concat(esc(u), "\">") : '';
            }
            catch (_a) {
                return '';
            }
        }, money = function (n) { return '₹' + Number(n || 0).toLocaleString('en-IN'); };
        function renderBreak24(board, o) {
            cancelAnimationFrame(frame);
            var s = o.settings || {}, b = s.break24 || {}, ps = Object.values(o.roster || {}), sold = ps.filter(function (p) { return p.status === 'sold'; }), teams = Object.values(o.teams || {});
            var rows = __spreadArray([], sold, true);
            if (b.historyMode === 'highest')
                rows.sort(function (a, b) { return b.price - a.price; });
            else if (b.historyMode === 'team')
                rows.sort(function (a, b) { return String(a.team).localeCompare(String(b.team)); });
            else
                rows.sort(function (a, b) { return (b.soldAt || 0) - (a.soldAt || 0); });
            if (b.historyMode === 'recent')
                rows = rows.slice(0, 20);
            var slides = Object.values(b.groups || {}).filter(function (g) { return g.on !== false; }).flatMap(function (g) { return Object.values(g.photos || {}).filter(function (p) { return p.url; }).map(function (p) { return (Object.assign(Object.assign({}, p), { name: g.name })); }); }), span = slides.reduce(function (a, p) { return a + Math.max(1, +p.sec || 5); }, 0), sponsors = Object.values(s.breakPhotos || {});
            var cards = rows.map(function (p) { var _a; return "<div class=\"b24card\">".concat(b.photos !== false ? pic(p.photo) : '', "<div><strong>").concat(esc(p.name), "</strong><small>").concat(esc(p.role || p.category), " \u00B7 ").concat(esc(p.village), "</small><small>").concat(b.logos !== false ? pic((_a = teams.find(function (t) { return t.id === p.teamId; })) === null || _a === void 0 ? void 0 : _a.logo) : '').concat(esc(p.team), "</small><b>").concat(money(p.price), "</b></div></div>"); }).join('');
            board.innerHTML = "<div class=\"b24 ".concat(esc(b.theme), "\"><div class=\"b24stadium\"></div><div class=\"b24beam\"></div><div class=\"b24ring\"><i></i><i></i><i></i></div><div class=\"b24top\"><aside id=\"b24left\" ").concat(b.show === false ? 'hidden' : '', "><h3></h3><div></div></aside><main><small>").concat(esc(o.title || 'AGCC 2027'), "</small><h1>").concat(esc(s.breakTitle || 'AUCTION BREAK'), "</h1><div id=\"b24clock\"><strong></strong><small>TIME REMAINING</small></div><p>").concat(esc(s.breakSubtitle || 'WE WILL BE BACK SHORTLY'), "</p></main><aside id=\"b24right\" ").concat(s.breakPhotoOn === false ? 'hidden' : '', "><h3>OUR SPONSORS</h3><div></div></aside></div><div class=\"b24history\" ").concat(b.history === false ? 'hidden' : '', "><header>").concat(esc(({ recent: 'RECENTLY SOLD', all: 'ALL SOLD PLAYERS', highest: 'HIGHEST SOLD', team: 'TEAM WISE' })[b.historyMode] || 'RECENTLY SOLD'), " <span>SOLD ").concat(sold.length, " \u00B7 UNSOLD ").concat(ps.filter(function (p) { return p.status === 'unsold'; }).length, " \u00B7 TOTAL ").concat(money(sold.reduce(function (a, p) { return a + Number(p.price || 0); }, 0)), "</span></header><div class=\"b24clip\"><div class=\"b24track\">").concat(cards || 'No sold players yet').concat(cards, "</div></div></div><footer><span>").concat(esc(s.breakTicker || 'AGCC 2027 • AUCTION WILL RESUME SHORTLY'), "</span></footer></div>");
            var root = board.firstElementChild, clock = root.querySelector('#b24clock'), track = root.querySelector('.b24track'), left = root.querySelector('#b24left'), right = root.querySelector('#b24right'), prev = -1, prevS = -1;
            clock.hidden = b.timerShow === false;
            var epoch = b.epoch || Date.now();
            function tick() {
                var _a, _b;
                if (!root.isConnected)
                    return;
                var now = Date.now(), elapsed = Math.max(0, (now - epoch) / 1000), n = b.end ? Math.max(0, Math.ceil((b.end - now) / 1000)) : Math.max(0, (_b = (_a = b.remaining) !== null && _a !== void 0 ? _a : b.duration) !== null && _b !== void 0 ? _b : 300);
                var urgent = n > 0 && n <= 10 && !clock.hidden;
                root.classList.toggle('urgent', urgent);
                clock.querySelector('strong').textContent = n === 0 ? 'GO' : urgent ? String(n) : String(Math.floor(n / 60)).padStart(2, '0') + ':' + String(n % 60).padStart(2, '0');
                clock.querySelector('small').textContent = n === 0 ? 'READY TO RESUME' : urgent ? 'GET READY' : 'TIME REMAINING';
                if (urgent && n !== lastBeep && b.sound && s.sound !== false && (s.output === 'all' || (s.output || 'obs') === (document.body.classList.contains('projector') ? 'projector' : 'obs'))) {
                    try {
                        audio || (audio = new AudioContext());
                        var osc = audio.createOscillator(), gain = audio.createGain();
                        osc.frequency.value = 650;
                        gain.gain.value = .07;
                        osc.connect(gain).connect(audio.destination);
                        osc.start();
                        osc.stop(audio.currentTime + .12);
                    }
                    catch (_c) { }
                }
                lastBeep = n;
                if (slides.length) {
                    var v = elapsed % span, i = 0;
                    while (i < slides.length - 1 && v >= Math.max(1, +slides[i].sec || 5)) {
                        v -= Math.max(1, +slides[i].sec || 5);
                        i++;
                    }
                    if (b.manual != null)
                        i = Math.max(0, Math.min(slides.length - 1, b.manual));
                    if (i !== prev) {
                        prev = i;
                        left.querySelector('h3').textContent = slides[i].name;
                        flip25(left.querySelector('div'), pic(slides[i].url) + "<section><b>".concat(esc(slides[i].person), "</b><strong>").concat(esc(slides[i].role), "</strong><small>").concat(esc(slides[i].extra), "</small></section>"), slides[i].sec);
                    }
                }
                else {
                    left.querySelector('h3').textContent = 'AGCC 2027';
                }
                if (sponsors.length) {
                    var i = Math.floor(elapsed / Math.max(1, s.breakPhotoInterval || 5)) % sponsors.length;
                    if (i !== prevS) {
                        prevS = i;
                        flip25(right.querySelector('div'), pic(sponsors[i]), s.breakPhotoInterval);
                    }
                }
                var width = track.scrollWidth / 2;
                track.style.transform = rows.length ? "translateX(-".concat(elapsed * Math.max(1, +b.speed || 65) % Math.max(1, width), "px)") : 'none';
                frame = requestAnimationFrame(tick);
            }
            tick();
        }
        function flip25(el, html, seconds) {
            var old = el.innerHTML;
            el.getAnimations().forEach(function (a) { return a.cancel(); });
            var ms = Math.min(600, Math.max(120, (+seconds || 5) * 250));
            if (!old) {
                el.innerHTML = html;
                return;
            }
            el.animate([{ transform: 'perspective(900px) rotateY(0deg)' }, { transform: 'perspective(900px) rotateY(90deg)' }], { duration: ms / 2, fill: 'forwards' }).onfinish = function () { el.innerHTML = html; el.animate([{ transform: 'perspective(900px) rotateY(-90deg)' }, { transform: 'perspective(900px) rotateY(0deg)' }], { duration: ms / 2, fill: 'forwards' }); };
        }
    };
    modules["broadcast-v23"] = function (module, exports, require) {
        "use strict";
        Object.defineProperty(exports, "__esModule", { value: true });
        exports.renderV23 = renderV23;
        function renderV23(o, projector, screen, h) {
            var _a;
            var stage = document.getElementById('stage'), lower = document.getElementById('lower');
            var n = Number((_a = (document.body.dataset.theme || '').match(/^v23-(\d+)$/)) === null || _a === void 0 ? void 0 : _a[1]);
            var active = n >= 6 && n <= 17 && screen === 'live' && !!o.player;
            stage.classList.toggle('v23-active', active);
            stage.classList.toggle('v23-live', active && projector);
            stage.dataset.v23 = active ? n : '';
            if (!active)
                return;
            var esc = h.esc, money = h.money, playerPic = h.playerPic, stats = h.stats, bidCards = h.bidCards, p = o.player, l = o.live || {};
            var title = ['IPL PREMIUM', 'NEON HOLOGRAM', 'ROYAL GOLD', 'BID BATTLE', 'CRYSTAL GLASS', 'DIGITAL RADAR', 'SIDE TOWER', 'CARBON SPORTS', 'EMERALD ELITE', 'ULTRA COMPACT'];
            var live = ['MEGA AUCTION ARENA', 'HOLOGRAM UNIVERSE', 'GOLDEN PALACE', 'BATTLE ARENA', 'DIGITAL COMMAND CENTER', 'CYBERPUNK 2077', 'PROFESSIONAL TV STUDIO', 'PLAYER PORTAL', 'AGCC SIGNATURE', 'GIANT LED BOARD'];
            lower.innerHTML = "<div class=\"v23-decor\" aria-hidden=\"true\"></div><div class=\"v23-photo\">".concat(playerPic(p), "</div><div class=\"v23-info\"><small>").concat(esc(l.status === 'bidding' ? 'LIVE AUCTION' : (l.status || 'LIVE').toUpperCase()), "</small><h1>").concat(esc(p.name), "</h1><p>").concat(esc(p.role || p.category || ''), " ").concat(p.village ? ' • ' + esc(p.village) : '', "</p><div class=\"v23-base\">BASE PRICE <b>").concat(money(p.base), "</b></div></div><div class=\"v23-bids\">").concat(bidCards(o), "</div><div class=\"v23-stats\">").concat(stats(p), "</div>");
        }
    };
    modules["hologram-v22"] = function (module, exports, require) {
        "use strict";
        Object.defineProperty(exports, "__esModule", { value: true });
        exports.stopHolo = stopHolo;
        exports.holo = holo;
        exports.ipl = ipl;
        exports.biddingHolo = biddingHolo;
        var active = null;
        var esc = function (s) { return String(s !== null && s !== void 0 ? s : '').replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]); }); };
        var money = function (n) { return '₹' + Number(n || 0).toLocaleString('en-IN'); };
        var img = function (u) {
            try {
                var x = new URL(u);
                return x.protocol === 'https:' ? "<img src=\"".concat(esc(x.href), "\" alt=\"\">") : '';
            }
            catch (_a) {
                return '';
            }
        };
        function stopHolo() {
            var _a;
            if (!active)
                return;
            var a = active;
            active = null;
            a.dead = true;
            clearInterval(a.timer);
            cancelAnimationFrame(a.frame);
            (_a = a.dispose) === null || _a === void 0 ? void 0 : _a.call(a);
            a.root.remove();
        }
        function holo(board, o, screen, field) {
            var _a;
            var c = ((_a = o.live) === null || _a === void 0 ? void 0 : _a[field + 'Showcase']) || {}, key = JSON.stringify([screen, field, c]);
            if ((active === null || active === void 0 ? void 0 : active.key) !== key) {
                stopHolo();
                board.replaceChildren();
                var root = document.createElement('div');
                root.className = 'holo21';
                root.innerHTML = '<div class="arena21"></div><div class="loading22">LOADING 3D HOLOGRAM…</div>';
                board.append(root);
                var a_2 = active = { key: key, root: root, tick: 0, o: o, screen: screen, c: c };
                a_2.timer = setInterval(function () { a_2.tick++; paint(a_2); }, 1000 * (Number(c.interval) || 10));
                build(a_2).catch(function (e) {
                    console.warn(e);
                    if (!a_2.dead) {
                        var cv = document.createElement("canvas");
                        cv.width = 1600;
                        cv.height = 900;
                        cv.style.cssText = "position:absolute;inset:5%;width:90%;height:90%";
                        a_2.root.appendChild(cv);
                        a_2.ctx = cv.getContext("2d");
                        a_2.tex = {};
                        var loading = a_2.root.querySelector(".loading22");
                        if (loading)
                            loading.remove();
                        paint(a_2);
                    }
                });
            }
            active.o = o;
            paint(active);
        }
        var cache = new Map();
        function photo(url, a) {
            if (!url)
                return null;
            try {
                if (new URL(url).protocol !== 'https:')
                    return null;
            }
            catch (_a) {
                return null;
            }
            if (!cache.has(url)) {
                var im_1 = new Image();
                im_1.crossOrigin = 'anonymous';
                cache.set(url, im_1);
                im_1.onload = function () {
                    if (active)
                        paint(active);
                };
                im_1.src = url;
            }
            var im = cache.get(url);
            return im.complete && im.naturalWidth ? im : null;
        }
        function paint(a) {
            if (!a.ctx)
                return;
            var o = a.o, screen = a.screen, c = a.c, g = a.ctx, ts = Object.values(o.teams || {}), ps = Object.values(o.roster || {}), pages = [];
            if (screen === 'teams') {
                for (var i = 0; i < Math.max(1, ts.length); i += 8)
                    pages.push({ title: 'TEAM OVERVIEW', items: ts.slice(i, i + 8) });
            }
            else if (screen === 'players') {
                for (var i = 0; i < Math.max(1, ps.length); i += 8)
                    pages.push({ title: 'PLAYER LIST', items: ps.slice(i, i + 8) });
            }
            else {
                var n = Math.max(0, ts.findIndex(function (t) { return t.id === c.team; })), ordered = ts.slice(n).concat(ts.slice(0, n));
                if (screen === 'showcase' && !c.auto)
                    ordered = ordered.slice(0, 1);
                var _loop_1 = function (t) {
                    var list = ps.filter(function (p) { return p.status === 'sold' && (p.teamId ? p.teamId === t.id : p.team === t.name); });
                    for (var i = 0; i < Math.max(1, list.length); i += 12)
                        pages.push({ title: t.name + ' • TEAM SQUAD', team: t, items: list.slice(i, i + 12) });
                };
                for (var _i = 0, ordered_1 = ordered; _i < ordered_1.length; _i++) {
                    var t = ordered_1[_i];
                    _loop_1(t);
                }
            }
            var page = pages[a.tick % pages.length] || { title: 'NO DATA', items: [] };
            g.clearRect(0, 0, 1600, 900);
            function text(v, x, y, size, color, align, max) {
                if (size === void 0) { size = 30; }
                if (color === void 0) { color = '#e8fbff'; }
                if (align === void 0) { align = 'left'; }
                if (max === void 0) { max = 1400; }
                g.font = "bold ".concat(size, "px Arial");
                g.fillStyle = color;
                g.textAlign = align;
                g.fillText(String(v !== null && v !== void 0 ? v : '—'), x, y, max);
            }
            function box(x, y, w, h, fill) {
                if (fill === void 0) { fill = 'rgba(4,40,65,.48)'; }
                g.fillStyle = fill;
                g.fillRect(x, y, w, h);
                g.strokeStyle = '#55dfff';
                g.lineWidth = 2;
                g.strokeRect(x, y, w, h);
            }
            function image(u, x, y, w, h, fallback) {
                var im = photo(u, a);
                if (im) {
                    var k = Math.min(w / im.width, h / im.height);
                    g.drawImage(im, x + (w - im.width * k) / 2, y + (h - im.height * k) / 2, im.width * k, im.height * k);
                }
                else {
                    text(fallback || '—', x + w / 2, y + h * .65, 36, '#85dfff', 'center', w);
                }
            }
            box(22, 22, 1556, 856, 'rgba(3,28,47,.46)');
            g.shadowColor = '#00dfff';
            g.shadowBlur = 24;
            g.strokeStyle = '#8cfaff';
            g.lineWidth = 5;
            g.strokeRect(25, 25, 1550, 850);
            g.shadowBlur = 0;
            text(o.title || 'AGCC AUCTION 2027', 800, 66, 27, '#8cefff', 'center');
            text(page.title, 800, 122, 46, '#fff', 'center');
            if (page.team) {
                image(page.team.logo, 45, 40, 90, 90, page.team.short);
                text("".concat(page.team.count, "/").concat(page.team.limit, " PLAYERS \u2022 REMAINING ").concat(money(page.team.purse)), 800, 165, 27, '#a4faff', 'center');
            }
            if (screen === 'teams') {
                page.items.forEach(function (t, i) { var x = 55 + i % 4 * 375, y = 155 + Math.floor(i / 4) * 330; box(x, y, 360, 310); image(t.logo, x + 115, y + 12, 130, 130, t.short); text(t.name, x + 180, y + 175, 30, '#fff', 'center', 340); text("".concat(t.count, "/").concat(t.limit, " PLAYERS"), x + 180, y + 215, 26, '#9efaff', 'center'); text(money(t.purse) + ' LEFT', x + 180, y + 254, 31, '#ffe19a', 'center'); text('MAX BID ' + (t.maxBid == null ? '—' : money(t.maxBid)), x + 180, y + 287, 24, '#a7efff', 'center'); });
            }
            else if (page.team) {
                page.items.forEach(function (p, i) { var x = 55 + i % 3 * 500, y = 190 + Math.floor(i / 3) * 157; box(x, y, 485, 145); image(p.photo, x + 8, y + 8, 115, 129, '—'); text(p.name, x + 135, y + 42, 30, '#fff', 'left', 335); text(p.role || p.category, x + 135, y + 80, 25, '#a7efff', 'left', 335); text(money(p.price), x + 135, y + 120, 32, '#ffe19a'); });
            }
            else {
                var cols_1 = [125, 510, 790, 1030, 1290];
                ['PLAYER', 'ROLE', 'VILLAGE', 'STATUS / TEAM', 'PRICE'].forEach(function (v, i) { return text(v, cols_1[i], 170, 23, '#9efaff'); });
                page.items.forEach(function (p, i) { var y = 190 + i * 77; box(55, y, 1490, 69); image(p.photo, 65, y + 4, 55, 60, ''); [p.name, p.role || p.category, p.village, (p.status || 'available') + ' ' + (p.team || ''), money(p.price || p.base)].forEach(function (v, j) { return text(v, cols_1[j], y + 45, 26, j === 4 ? '#ffe19a' : '#e8fbff', 'left', [370, 270, 230, 250, 240][j]); }); });
            }
            if (!page.items.length)
                text('NO ENTRIES YET', 800, 450, 40, '#fff', 'center');
            for (var y = 30; y < 870; y += 8) {
                g.fillStyle = 'rgba(100,230,255,.045)';
                g.fillRect(30, y, 1540, 2);
            }
            text('ARATI GRAM CRICKET CARNIVAL  •  ' + (pages.length ? a.tick % pages.length + 1 : 0) + '/' + pages.length, 800, 852, 23, '#8cefff', 'center');
            a.tex.needsUpdate = true;
        }
        function build(a) {
            return __awaiter(this, void 0, void 0, function () {
                function loop(t) {
                    if (a.dead)
                        return;
                    a.frame = requestAnimationFrame(loop);
                    camera.position.x = 2 + Math.sin(t * .00025) * 1.1;
                    camera.lookAt(0, 4.6, 0);
                    panel.rotation.y = -.12 + Math.sin(t * .0004) * .045;
                    panel.position.y = 5.7 + Math.sin(t * .001) * .08;
                    beam.material.opacity = .065 + Math.sin(t * .002) * .02;
                    r.render(scene, camera);
                }
                var T, scene, camera, r, light, mat, mesh, i, crowd, d, i, k, b, rad, i, b, j, gold, wood, head, handle, cv, panel, beam, ring;
                return __generator(this, function (_t) {
                    switch (_t.label) {
                        case 0: return [4 /*yield*/, window.agThree()];
                        case 1:
                            T = _t.sent();
                            if (a.dead)
                                return [2 /*return*/];
                            scene = new T.Scene();
                            scene.background = new T.Color(0x071422);
                            scene.fog = new T.FogExp2(0x071422, .025);
                            camera = new T.PerspectiveCamera(45, 1920 / 1080, .1, 100), r = new T.WebGLRenderer({ antialias: true });
                            r.setSize(1920, 1080);
                            a.root.querySelector('.arena21').append(r.domElement);
                            scene.add(new T.HemisphereLight(0xaaddff, 0x172c25, 2));
                            light = new T.PointLight(0x00ccff, 180, 60);
                            light.position.set(0, 7, 8);
                            scene.add(light);
                            mat = function (color) { return new T.MeshStandardMaterial({ color: color, metalness: .5, roughness: .35 }); };
                            mesh = function (g, m, x, y, z) { var q = new T.Mesh(g, m); q.position.set(x, y, z); scene.add(q); return q; };
                            mesh(new T.CylinderGeometry(32, 32, .3, 96), mat(0x164b32), 0, -.3, 0);
                            for (i = 0; i < 8; i++)
                                mesh(new T.CylinderGeometry(20 + i, 19 + i, .65, 96, 1, true), new T.MeshStandardMaterial({ color: i % 2 ? 0x223b53 : 0x101e32, side: T.DoubleSide }), 0, 1 + i * .65, 0);
                            crowd = new T.InstancedMesh(new T.SphereGeometry(.12, 5, 4), new T.MeshBasicMaterial(), 3000), d = new T.Object3D();
                            for (i = 0; i < 3000; i++) {
                                k = i % 8, b = Math.random() * 6.283, rad = 19.5 + k;
                                d.position.set(Math.cos(b) * rad, 1.4 + k * .65, Math.sin(b) * rad);
                                d.updateMatrix();
                                crowd.setMatrixAt(i, d.matrix);
                                crowd.setColorAt(i, new T.Color().setHSL(Math.random(), .5, .35));
                            }
                            scene.add(crowd);
                            for (i = 0; i < 8; i++) {
                                b = i * Math.PI / 4;
                                for (j = 0; j < 12; j++)
                                    mesh(new T.BoxGeometry(.35, .35, .35), new T.MeshBasicMaterial({ color: 0xe6faff }), Math.cos(b) * 25 + (j % 4) * .45, 9 + Math.floor(j / 4) * .45, Math.sin(b) * 25);
                            }
                            mesh(new T.BoxGeometry(15, .6, 4), mat(0x152b3b), 0, 1, 4);
                            mesh(new T.BoxGeometry(15, .07, 4.05), new T.MeshBasicMaterial({ color: 0xdaa94e }), 0, 1.32, 4);
                            gold = mat(0xc18c38), wood = mat(0x69351b);
                            mesh(new T.CylinderGeometry(.65, .75, .2, 32), wood, -4, 1.45, 4);
                            head = mesh(new T.CylinderGeometry(.38, .38, 1, 32), gold, -4, 1.95, 4);
                            head.rotation.z = 1.57;
                            handle = mesh(new T.CylinderGeometry(.09, .12, 2, 24), wood, -4, 1.65, 5);
                            handle.rotation.x = 1.25;
                            cv = document.createElement('canvas');
                            cv.width = 1600;
                            cv.height = 900;
                            a.ctx = cv.getContext('2d');
                            a.tex = new T.CanvasTexture(cv);
                            a.tex.colorSpace = T.SRGBColorSpace;
                            panel = mesh(new T.PlaneGeometry(12.8, 7.2), new T.MeshBasicMaterial({ map: a.tex, transparent: true, depthWrite: false, side: T.DoubleSide }), 0, 5.7, 0);
                            beam = mesh(new T.CylinderGeometry(5.8, .65, 4, 4, 1, true), new T.MeshBasicMaterial({ color: 0x00cfff, transparent: true, opacity: .07, side: T.DoubleSide, depthWrite: false }), 0, 3, 0);
                            beam.rotation.y = Math.PI / 4;
                            ring = mesh(new T.TorusGeometry(1.2, .045, 12, 64), new T.MeshBasicMaterial({ color: 0x55eeff }), 0, 1.4, 0);
                            ring.rotation.x = Math.PI / 2;
                            camera.position.set(2, 6, 19);
                            camera.lookAt(0, 4.6, 0);
                            paint(a);
                            a.root.querySelector('.loading22').remove();
                            a.dispose = function () { scene.traverse(function (x) { var _a, _b; (_a = x.geometry) === null || _a === void 0 ? void 0 : _a.dispose(); (_b = x.material) === null || _b === void 0 ? void 0 : _b.dispose(); }); a.tex.dispose(); r.dispose(); r.domElement.remove(); };
                            a.frame = requestAnimationFrame(loop);
                            return [2 /*return*/];
                    }
                });
            });
        }
        function ipl(o) { var p = o.player, l = o.live || {}, ts = Object.values(o.teams || {}), t = ts.find(function (t) { return t.id === l.team; }) || o.team, prev = ts.find(function (t) { var _a; return t.id === ((_a = l.previousBid) === null || _a === void 0 ? void 0 : _a.team) && t.id !== l.team; }); var stats = [['MTS', p.statMatches], ['RUNS', p.statRuns], ['WKTS', p.statWickets], ['BEST', p.statBest], ['SR', p.statStrike], ['ECON', p.statEconomy]].filter(function (x) { return x[1] != null && x[1] !== ''; }); return "<div class=\"ipl21\"> <div class=\"portrait21\">".concat(img(p.photo), "</div><div class=\"iplrow21\"><aside>").concat(img(t === null || t === void 0 ? void 0 : t.logo), "</aside><section>BASE PRICE<strong>").concat(money(p.base), "</strong></section><section><b>").concat(esc(p.name), "</b><small>").concat(esc(p.role || p.category), " \u2022 ").concat(esc(p.village || ''), "</small></section><section>").concat(esc(l.status === 'sold' ? 'SOLD' : l.status === 'unsold' ? 'UNSOLD' : 'CURRENT BID'), "<strong>").concat(money(l.bid), "</strong></section><aside>").concat(img(prev === null || prev === void 0 ? void 0 : prev.logo), "</aside></div><footer>").concat(stats.length ? esc(p.statSeason || '2026') + ' SEASON • ' + stats.map(function (_t) {
            var k = _t[0], v = _t[1];
            return k + ' ' + esc(v);
        }).join('　 •　 ') : 'AGCC AUCTION 2027', "</footer></div>"); }
        function biddingHolo(o) { var p = o.player, l = o.live || {}, ts = Object.values(o.teams || {}), t = ts.find(function (x) { return x.id === l.team; }) || o.team, prev = ts.find(function (x) { var _a; return x.id === ((_a = l.previousBid) === null || _a === void 0 ? void 0 : _a.team) && x.id !== l.team; }); var team = function (x, win) { return x ? "<section class=\"".concat(win ? 'winner22' : '', "\">").concat(img(x.logo), "<small>MAX BID</small><b>").concat(x.maxBid == null ? '—' : money(x.maxBid), "</b></section>") : ''; }; return "<div class=\"bidHolo22\"><div class=\"orbit22\">".concat(img(p.photo), "</div><h1>").concat(esc(p.name), "</h1><small>").concat(esc(p.role || p.category), " \u2022 ").concat(esc(p.village), "</small><label>").concat(esc(l.status === 'sold' ? 'SOLD' : l.status === 'unsold' ? 'UNSOLD' : 'CURRENT BID'), "</label><strong>").concat(money(l.bid), "</strong><div class=\"duel22\">").concat(team(t, true)).concat(prev ? '<b>VS</b>' + team(prev, false) : '', "</div><div class=\"scan22\"></div></div>"); }
    };
    modules["welcome-v20"] = function (module, exports, require) {
        "use strict";
        Object.defineProperty(exports, "__esModule", { value: true });
        exports.stopWelcome = stopWelcome;
        exports.welcomeArena = welcomeArena;
        var entry_v31_js_v_36_1 = require("./entry-v31.js?v=36");
        var active = null;
        function stopWelcome() {
            var _a;
            if (!active)
                return;
            active.dead = true;
            cancelAnimationFrame(active.frame);
            (_a = active.dispose) === null || _a === void 0 ? void 0 : _a.call(active);
            active.root.remove();
            active = null;
        }
        function welcomeArena(board, o) {
            var _a;
            var w = ((_a = o.settings) === null || _a === void 0 ? void 0 : _a.welcome20) || {}, mode = w.mode || 'both';
            var entries = [];
            if (w.source === 'manual') {
                entries = (w.selected || []).filter(function (x) { return mode === 'both' || x.startsWith(mode + ':'); }).map(function (x) { return ({ src: x.slice(x.indexOf(':') + 1), name: '' }); });
                entries.push.apply(entries, (w.urls || []).map(function (src) { return ({ src: src, name: '' }); }));
            }
            else {
                if (mode !== 'player')
                    entries.push.apply(entries, Object.values(o.teams || {}).map(function (t) { return ({ src: t.logo, name: t.name }); }));
                if (mode !== 'logo')
                    entries.push.apply(entries, Object.values(o.roster || {}).filter(function (p) { return p.photo; }).map(function (p) { return ({ src: p.photo, name: p.name }); }));
            }
            if (w.carousel29) {
                var c = w.carousel29, s = o.settings || {};
                entries = [];
                if (c.teams)
                    entries.push.apply(entries, Object.values(o.teams || {}).filter(function (t) { return t.logo; }).map(function (t) { return ({ src: t.logo, name: t.name }); }));
                if (c.players)
                    entries.push.apply(entries, Object.values(o.roster || {}).filter(function (p) { return p.photo; }).map(function (p) { return ({ src: p.photo, name: p.name }); }));
                if (c.members)
                    entries.push.apply(entries, Object.values(s.members || {}).filter(function (m) { return m.photo; }).map(function (m) { return ({ src: m.photo, name: m.name, role: m.role }); }));
                if (c.sponsors)
                    entries.push.apply(entries, Object.values(s.breakPhotos || {}).map(function (m) { return typeof m === 'string' ? { src: m, name: 'OFFICIAL SPONSOR' } : { src: m.url || m.photo, name: m.name || 'OFFICIAL SPONSOR' }; }).filter(function (m) { return m.src; }));
            }
            var key = JSON.stringify([w, entries, o.title]);
            if ((active === null || active === void 0 ? void 0 : active.key) === key)
                return;
            stopWelcome();
            board.replaceChildren();
            var root = document.createElement('div');
            root.style.cssText = 'position:absolute;inset:0;overflow:hidden;background:#09091e;color:#ffdc80;text-align:center;font-family:Arial';
            board.append(root);
            var title = document.createElement('div');
            title.style.cssText = 'position:absolute;z-index:2;top:35px;width:100%;font-weight:900;font-size:78px;text-shadow:0 5px #916021,0 0 25px #ffc548';
            title.textContent = w.title || o.title || 'AGCC AUCTION 2027';
            root.append(title);
            var sub = document.createElement('div');
            sub.style.cssText = 'position:absolute;z-index:2;top:130px;width:100%;font-size:24px;letter-spacing:5px;color:white';
            sub.textContent = 'ARATI GRAM CRICKET CARNIVAL';
            root.append(sub);
            var foot = document.createElement('div');
            foot.style.cssText = 'position:absolute;bottom:35px;width:100%;z-index:2;font-size:30px;letter-spacing:7px';
            foot.textContent = w.footer || 'WELCOME TO THE MEGA AUCTION';
            root.append(foot);
            if (w.logo) {
                var img = new Image();
                img.src = w.logo;
                img.style.cssText = 'position:absolute;left:45px;top:35px;width:120px;height:120px;object-fit:contain;z-index:3';
                root.append(img);
            }
            var a = active = { key: key, root: root, dead: false };
            build(a, w, entries).catch(function (e) {
                if (!a.dead) {
                    window.agWelcomeFallback(a, w, entries);
                    console.warn(e);
                }
            });
        }
        function build(a, w, entries) {
            return __awaiter(this, void 0, void 0, function () {
                function mesh(g, m, x, y, z, parent) {
                    if (parent === void 0) { parent = scene; }
                    var o = new T.Mesh(g, m);
                    o.position.set(x, y, z);
                    parent.add(o);
                    return o;
                }
                function cyl(r, h, y, m) { return mesh(new T.CylinderGeometry(r, r, h, 96), m, 0, y, 0); }
                function neon(r, t, y, c) { var o = mesh(new T.TorusGeometry(r, t, 12, 128), new T.MeshBasicMaterial({ color: c }), 0, y, 0); o.rotation.x = Math.PI / 2; }
                function paint(panel, item) {
                    var ctx = panel.ctx, tex = panel.tex, seq = ++panel.seq;
                    function base() {
                        var g = ctx.createLinearGradient(0, 0, 512, 256);
                        g.addColorStop(0, '#071b42');
                        g.addColorStop(.5, '#25387a');
                        g.addColorStop(1, '#101638');
                        ctx.fillStyle = g;
                        ctx.fillRect(0, 0, 512, 256);
                        ctx.strokeStyle = '#67caff';
                        ctx.lineWidth = 7;
                        ctx.strokeRect(5, 5, 502, 246);
                        ctx.fillStyle = 'white';
                        ctx.font = 'bold 25px Arial';
                        ctx.textAlign = 'center';
                        ctx.fillText((item === null || item === void 0 ? void 0 : item.name) || 'AGCC 2027', 256, (item === null || item === void 0 ? void 0 : item.role) ? 211 : 235, 480);
                        if (item === null || item === void 0 ? void 0 : item.role) {
                            ctx.font = 'bold 19px Arial';
                            ctx.fillStyle = '#ffdc80';
                            ctx.fillText(item.role, 256, 238, 480);
                        }
                    }
                    base();
                    tex.needsUpdate = true;
                    if (!(item === null || item === void 0 ? void 0 : item.src))
                        return;
                    var img = new Image();
                    img.crossOrigin = 'anonymous';
                    img.onload = function () {
                        if (a.dead || seq !== panel.seq)
                            return;
                        base();
                        var scale = Math.min(470 / img.width, (item.role ? 175 : 190) / img.height);
                        if (w.bottom35 && w.bottom35 !== 'original') {
                            (0, entry_v31_js_v_36_1.photo35)(ctx, img, 256 - img.width * scale / 2, 12, img.width * scale, img.height * scale, w.bottom35);
                        }
                        else
                            ctx.drawImage(img, 256 - img.width * scale / 2, 12, img.width * scale, img.height * scale);
                        tex.needsUpdate = true;
                    };
                    img.src = item.src;
                }
                function refresh() { panels.forEach(function (p, i) { return paint(p, entries[(page * 8 + i) % entries.length]); }); }
                function frame(t) {
                    if (a.dead)
                        return;
                    start !== null && start !== void 0 ? start : (start = t);
                    var s = (t - start) / 1000, next = Math.floor(s / 12);
                    if (next !== page && entries.length > 8) {
                        page = next;
                        refresh();
                    }
                    var angle = .12 + (w.camera === false ? 0 : s * .108);
                    ring.rotation.y = s * .16 * (Number(w.speed) || 3) / 3;
                    var h = w.hammer === false ? 0 : s;
                    hammer.position.set(-.6, 4.5 + Math.sin(h * 1.4) * .3, 0);
                    hammer.rotation.set(.12, Math.sin(h * .5) * .35, -.48 + Math.sin(h) * .08);
                    camera.position.set(Math.sin(angle) * 24, 9, Math.cos(angle) * 24);
                    if (w.shake29) {
                        var phase = s % 10;
                        if (phase < .45) {
                            var amp = .13 * (1 - phase / .45);
                            camera.position.x += Math.sin(phase * 100) * amp;
                            camera.position.y += Math.cos(phase * 87) * amp;
                        }
                    }
                    camera.lookAt(0, 5.3, 0);
                    renderer.render(scene, camera);
                    a.frame = requestAnimationFrame(frame);
                }
                var T, scene, camera, renderer, _i, _t, _u, c, p, x, y, z, l, mat, gold, wood, dark, i, i, r, crowd, dummy, i, row, b, r, i, j, ring, panels, i, cv, ctx, tex, page, _v, _w, y, hammer, _x, _y, _z, r, h, y, m, handle, band, stars, i, sg, start;
                return __generator(this, function (_0) {
                    switch (_0.label) {
                        case 0: return [4 /*yield*/, window.agThree()];
                        case 1:
                            T = _0.sent();
                            if (a.dead)
                                return [2 /*return*/];
                            scene = new T.Scene();
                            scene.background = new T.Color(0x09091e);
                            scene.fog = new T.FogExp2(0x100a25, .018);
                            camera = new T.PerspectiveCamera(46, 1920 / 1080, .1, 160), renderer = new T.WebGLRenderer({ antialias: true });
                            renderer.setSize(1920, 1080);
                            renderer.toneMapping = T.ACESFilmicToneMapping;
                            renderer.toneMappingExposure = 1.45;
                            renderer.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%';
                            a.root.prepend(renderer.domElement);
                            scene.add(new T.HemisphereLight(0xaaaaff, 0x29152a, 2.3));
                            for (_i = 0, _t = [[0xd840ff, 160, -9, 8, 2], [0x3388ff, 180, 10, 7, -3], [0xffc16b, 100, 0, 9, 8]]; _i < _t.length; _i++) {
                                _u = _t[_i], c = _u[0], p = _u[1], x = _u[2], y = _u[3], z = _u[4];
                                l = new T.PointLight(c, p, 80, 1.5);
                                l.position.set(x, y, z);
                                scene.add(l);
                            }
                            mat = function (color, metalness, roughness) {
                                if (metalness === void 0) { metalness = .2; }
                                if (roughness === void 0) { roughness = .35; }
                                return new T.MeshStandardMaterial({ color: color, metalness: metalness, roughness: roughness });
                            }, gold = mat(0xeeb94c, .85, .23), wood = mat(0x582716), dark = mat(0x17152c, .65);
                            cyl(35, .3, -.3, mat(0x243b2d));
                            for (i = 0; i < 4; i++) {
                                cyl(5.2 - i * .65, .45, i * .45, dark);
                                cyl(5.22 - i * .65, .045, i * .45 + .23, gold);
                            }
                            neon(3.3, .055, 1.6, 0xffca60);
                            for (i = 0; i < 9; i++) {
                                r = 19 + i * .8;
                                mesh(new T.CylinderGeometry(r + .8, r, .6, 96, 1, true), new T.MeshStandardMaterial({ color: i % 2 ? 0x242044 : 0x131c3a, side: T.DoubleSide }), 0, 1.4 + i * .62, 0);
                            }
                            crowd = new T.InstancedMesh(new T.SphereGeometry(.095, 5, 4), new T.MeshBasicMaterial({ color: 0xffffff }), 4200), dummy = new T.Object3D();
                            for (i = 0; i < 4200; i++) {
                                row = i % 9, b = Math.random() * Math.PI * 2, r = 19.3 + row * .8;
                                dummy.position.set(Math.cos(b) * r, 1.85 + row * .62 + Math.random() * .2, Math.sin(b) * r);
                                dummy.updateMatrix();
                                crowd.setMatrixAt(i, dummy.matrix);
                                crowd.setColorAt(i, new T.Color().setHSL(Math.random(), .5, .2 + Math.random() * .45));
                            }
                            scene.add(crowd);
                            for (i = 0; i < 12; i++)
                                for (j = 0; j < 5; j++)
                                    mesh(new T.SphereGeometry(.18, 8, 6), new T.MeshBasicMaterial({ color: 0xffeed0 }), Math.cos(i * Math.PI / 6) * 24, 9 + j * .35, Math.sin(i * Math.PI / 6) * 24);
                            ring = new T.Group();
                            scene.add(ring);
                            ring.position.y = 8.4;
                            panels = [];
                            for (i = 0; i < 8; i++) {
                                cv = document.createElement('canvas');
                                cv.width = 512;
                                cv.height = 256;
                                ctx = cv.getContext('2d'), tex = new T.CanvasTexture(cv);
                                tex.colorSpace = T.SRGBColorSpace;
                                mesh(new T.CylinderGeometry(7.5, 7.5, 2.25, 32, 1, true, i * Math.PI / 4, Math.PI / 4 - .012), new T.MeshBasicMaterial({ map: tex, side: T.DoubleSide }), 0, 0, 0, ring);
                                panels.push({ ctx: ctx, tex: tex, seq: 0 });
                            }
                            page = 0;
                            refresh();
                            for (_v = 0, _w = [7.15, 9.65]; _v < _w.length; _v++) {
                                y = _w[_v];
                                neon(7.55, .085, y, 0xf477ff);
                            }
                            neon(6.2, .04, 6.7, 0x6cbcff);
                            hammer = new T.Group();
                            scene.add(hammer);
                            for (_x = 0, _y = [[.8, 1.85, 0, gold], [1.05, .34, 1.02, wood], [1.05, .34, -1.02, wood], [.96, .1, 1.22, gold], [.96, .1, -1.22, gold]]; _x < _y.length; _x++) {
                                _z = _y[_x], r = _z[0], h = _z[1], y = _z[2], m = _z[3];
                                mesh(new T.CylinderGeometry(r, r, h, 48), m, 0, y, 0, hammer);
                            }
                            handle = mesh(new T.CylinderGeometry(.17, .26, 3.9, 32), wood, 2.45, 0, 0, hammer);
                            handle.rotation.z = Math.PI / 2;
                            band = mesh(new T.CylinderGeometry(.31, .31, .35, 32), gold, .8, 0, 0, hammer);
                            band.rotation.z = Math.PI / 2;
                            hammer.scale.setScalar(1.25);
                            stars = new Float32Array(2100);
                            for (i = 0; i < stars.length; i += 3) {
                                stars[i] = (Math.random() - .5) * 42;
                                stars[i + 1] = Math.random() * 18;
                                stars[i + 2] = (Math.random() - .5) * 42;
                            }
                            sg = new T.BufferGeometry();
                            sg.setAttribute('position', new T.BufferAttribute(stars, 3));
                            scene.add(new T.Points(sg, new T.PointsMaterial({ color: 0xdca9ff, size: .065, transparent: true, opacity: .8 })));
                            a.dispose = function () {
                                scene.traverse(function (x) {
                                    var _a, _b;
                                    (_a = x.geometry) === null || _a === void 0 ? void 0 : _a.dispose();
                                    if (x.material) {
                                        (_b = x.material.map) === null || _b === void 0 ? void 0 : _b.dispose();
                                        x.material.dispose();
                                    }
                                });
                                renderer.dispose();
                                renderer.forceContextLoss();
                            };
                            start = null;
                            a.frame = requestAnimationFrame(frame);
                            return [2 /*return*/];
                    }
                });
            });
        }
    };
    modules["management-v25"] = function (module, exports, require) {
        "use strict";
        Object.defineProperty(exports, "__esModule", { value: true });
        exports.updateManagement25 = updateManagement25;
        var key = '', timer;
        function updateManagement25(s, projector, screen, _t) {
            var esc = _t.esc, pic = _t.pic;
            var _a, _b, _c, _d, _e, _f;
            var a = ((_a = s.management25) === null || _a === void 0 ? void 0 : _a[projector ? 'projector' : 'obs']) || {}, on = (_c = (_b = a.screens) === null || _b === void 0 ? void 0 : _b[screen]) !== null && _c !== void 0 ? _c : (screen === 'live' && (projector ? s.memberOn : s.memberObs) !== false), members = Object.values(s.members || {}).filter(function (m) { return m.name; }), next = JSON.stringify([a, on, members, s.memberInterval]);
            if (next === key)
                return;
            key = next;
            clearInterval(timer);
            (_d = document.getElementById('management25')) === null || _d === void 0 ? void 0 : _d.remove();
            (_e = document.getElementById('management14')) === null || _e === void 0 ? void 0 : _e.remove();
            if (!on || !members.length)
                return;
            var el = document.createElement('div');
            el.id = 'management25';
            el.className = "m25 t".concat(Math.max(0, Math.min(4, +a.theme || 0)), " ").concat(['tr', 'tl', 'br', 'bl'].includes(a.position) ? a.position : 'tr', " ").concat(['small', 'medium', 'large'].includes(a.size) ? a.size : 'small');
            el.style.setProperty('--speed', Math.max(1, Math.min(20, +a.speed || 4)) + 's');
            el.style.setProperty('--glow', Math.max(0, Math.min(40, (_f = a.glow) !== null && _f !== void 0 ? _f : 18)) + 'px');
            document.getElementById('stage').append(el);
            var i = 0;
            function paint() { var m = members[i++ % members.length]; el.innerHTML = (a.photo !== false ? pic(m.photo) : '') + "<div>".concat(a.name !== false ? "<b>".concat(esc(m.name), "</b>") : '').concat(a.role !== false ? "<small>".concat(esc(m.role), "</small>") : '', "</div>"); }
            paint();
            timer = setInterval(paint, 1000 * Math.max(5, +s.memberInterval || 10));
        }
    };
    modules["overlay-v19"] = function (module, exports, require) {
        "use strict";
        Object.defineProperty(exports, "__esModule", { value: true });
        var wel_v33_js_v_36_1 = require("./wel-v33.js?v=36");
        var entry_v31_js_v_36_1 = require("./entry-v31.js?v=36");
        var overview_v27_js_1 = require("./overview-v27.js");
        var break_v24_js_v_25_1 = require("./break-v24.js?v=25");
        var broadcast_v23_js_1 = require("./broadcast-v23.js");
        var hologram_v22_js_1 = require("./hologram-v22.js");
        var welcome_v20_js_v_36_1 = require("./welcome-v20.js?v=36");
        var sound_js_1 = require("./sound.js");
        var config_js_1 = require("./config.js");
        var $ = function (x) { return document.getElementById(x); }, esc = function (s) { return String(s !== null && s !== void 0 ? s : '').replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]); }); }, pic = function (s) {
            try {
                var u = new URL(s);
                return u.protocol === 'https:' ? "<img src=\"".concat(esc(u.href), "\">") : '';
            }
            catch (_a) {
                return '';
            }
        }, money = function (n) { return '₹' + Number(n || 0).toLocaleString('en-IN'); };
        var music = null, breakWanted = false, breakSettings = {}, localMuted = false, blocked = false, playingRequest = false;
        var soundButton = $('audioEnable');
        function soundIcon() {
            if (!soundButton)
                return;
            soundButton.textContent = localMuted ? '🔇' : '🔊';
            soundButton.title = localMuted ? 'Unmute sound' : blocked ? 'Browser blocked autoplay — tap to enable' : 'Mute sound';
            soundButton.setAttribute('aria-label', soundButton.title);
            soundButton.setAttribute('aria-pressed', String(localMuted));
        }
        function tryMusic() {
            if (!music || !breakWanted || localMuted || !music.paused || playingRequest)
                return;
            playingRequest = true;
            var current = music;
            current.play().then(function () {
                if (music === current) {
                    blocked = false;
                    soundIcon();
                }
            }).catch(function (e) {
                if (music === current) {
                    blocked = e.name === 'NotAllowedError';
                    soundIcon();
                    if (!blocked)
                        console.warn('Break music playback failed', e);
                }
            }).finally(function () { playingRequest = false; });
        }
        function breakAudio(on, s) {
            var _a;
            breakWanted = on;
            breakSettings = s;
            var src = (s.breakUrl || '').trim() || 'assets/sounds/break.wav';
            if (!on) {
                music === null || music === void 0 ? void 0 : music.pause();
                if (music)
                    music.currentTime = 0;
                blocked = false;
                soundIcon();
                return;
            }
            if (!music || music.dataset.src !== src) {
                music === null || music === void 0 ? void 0 : music.pause();
                music = new Audio(src);
                music.dataset.src = src;
                music.loop = true;
                music.preload = 'auto';
                music.addEventListener('error', function () { return console.warn('Break music URL could not be loaded', src); });
            }
            music.volume = Math.max(0, Math.min(1, ((_a = s.breakVolume) !== null && _a !== void 0 ? _a : 45) / 100));
            if (localMuted)
                music.pause();
            else
                tryMusic();
        }
        var audioLast = null, screenLast = null;
        document.addEventListener('pointerdown', function (e) {
            (0, sound_js_1.unlockSound)();
            if (!localMuted)
                (0, entry_v31_js_v_36_1.retryEntryMusic)();
            if (e.target !== soundButton && !localMuted)
                tryMusic();
        });
        soundButton === null || soundButton === void 0 ? void 0 : soundButton.addEventListener('click', function () {
            var _a;
            (0, sound_js_1.unlockSound)();
            if (((_a = soundButton.dataset.entryAudio) === null || _a === void 0 ? void 0 : _a.startsWith('Tap')) && !localMuted) {
                (0, entry_v31_js_v_36_1.retryEntryMusic)();
                return;
            }
            if (blocked && !localMuted) {
                tryMusic();
                return;
            }
            localMuted = !localMuted;
            if (localMuted) {
                music === null || music === void 0 ? void 0 : music.pause();
                (0, entry_v31_js_v_36_1.stopEntryMusic)();
            }
            else
                tryMusic();
            soundIcon();
        });
        soundIcon();
        var last = '', timer, first = true;
        var showcaseTimer = null, showcaseKey = '', showcaseTick = 0, showcaseData = null;
        function playerPic(p) { return "<span class=playerpic>".concat(pic(p.photo)).concat(p.village ? "<span class=\"vtag ".concat(/^arati$/i.test(p.village) ? 'arati' : 'other', "\">").concat(esc(p.village), "</span>") : '', "</span>"); }
        function stats(p) { var a = [['Matches', p.statMatches], ['Runs', p.statRuns], ['Wickets', p.statWickets], ['Best', p.statBest], ['SR', p.statStrike], ['Economy', p.statEconomy]].filter(function (_t) {
            var k = _t[0], v = _t[1];
            return v !== '' && v != null;
        }); return a.length ? "<div class=prevstats><small>".concat(esc(p.statSeason || '2026'), " SEASON STATISTICS</small><div>").concat(a.map(function (_t) {
            var k = _t[0], v = _t[1];
            return "<span>".concat(k, "<b>").concat(esc(v), "</b></span>");
        }).join(''), "</div></div>") : ''; }
        function flowers() { var f = document.createElement('div'); f.className = 'flowerlayer'; f.innerHTML = Array.from({ length: 75 }, function (_, i) { return "<i style=\"left:".concat(i * 37 % 100, "%;animation-delay:").concat(i % 10 * .1, "s\">").concat(['🌸', '🌺', '🌼', '🌹'][i % 4], "</i>"); }).join(''); $('stage').append(f); setTimeout(function () { return f.remove(); }, 4200); }
        function stopShowcase() { clearInterval(showcaseTimer); showcaseTimer = null; showcaseKey = ''; }
        function showcase(o, field) {
            var _a, _b;
            var c = ((_a = o.live) === null || _a === void 0 ? void 0 : _a[field + 'Showcase']) || {}, ts = Object.values(o.teams || {}), start = Math.max(0, ts.findIndex(function (t) { return t.id === c.team; })), ordered = ts.slice(start).concat(ts.slice(0, start)), chosen = c.auto ? ordered : ordered.slice(0, 1), pages = chosen.flatMap(function (t) { var ps = Object.values(o.roster || {}).filter(function (p) { return p.status === 'sold' && (p.teamId ? p.teamId === t.id : p.team === t.name); }); return Array.from({ length: Math.max(1, Math.ceil(ps.length / 12)) }, function (_, i) { return ({ t: t, ps: ps.slice(i * 12, i * 12 + 12), page: i + 1, total: Math.max(1, Math.ceil(ps.length / 12)) }); }); });
            var board = $('screenboard');
            if (!pages.length) {
                board.innerHTML = '<div class=breakcenter><h1>No teams</h1></div>';
                return;
            }
            var _t = pages[showcaseTick % pages.length], t = _t.t, ps = _t.ps, page = _t.page, total = _t.total;
            board.innerHTML = "<div class=showcase><header><small>".concat(esc(o.title || 'AGCC AUCTION'), " \u2022 TEAM SQUAD</small><div class=showhead>").concat(pic(t.logo), "<div><h1>").concat(esc(t.name), "</h1><p>").concat(t.count, "/").concat(t.limit, " PLAYERS \u2022 ").concat(Math.max(0, t.limit - t.count), " SLOTS LEFT</p></div><aside>USED POINTS <b>").concat(money(((_b = t.budget) !== null && _b !== void 0 ? _b : t.purse) - t.purse), "</b> AVAILABLE POINTS <b>").concat(money(t.purse), "</b></aside></div></header><div class=showgrid>").concat(ps.map(function (p) { return "<div class=showplayer>".concat(playerPic(p), "<div><b>").concat(esc(p.name), "</b><small>").concat(esc(p.role || p.category), "</small><strong>").concat(money(p.price), "</strong></div></div>"); }).join('') || '<p>No players sold yet</p>', "</div><footer>ARATI GRAM CRICKET CARNIVAL \u2022 PAGE ").concat(page, "/").concat(total, "</footer></div>");
        }
        function updateShowcase(o, field) {
            var _a;
            var c = ((_a = o.live) === null || _a === void 0 ? void 0 : _a[field + 'Showcase']) || {}, key = JSON.stringify([field, c]);
            showcaseData = o;
            if (key !== showcaseKey) {
                stopShowcase();
                showcaseKey = key;
                showcaseTick = 0;
                showcaseTimer = setInterval(function () { showcaseTick++; showcase(showcaseData, field); }, 1000 * ([5, 10, 15, 20, 30].includes(Number(c.interval)) ? Number(c.interval) : 10));
            }
            showcase(o, field);
        }
        function bidCards(o) {
            var l = o.live || {}, t = o.team, prev = l.previousBid, teams = Object.values(o.teams || {}), leader = l.team ? (teams.find(function (x) { return x.id === l.team; }) || t) : null, other = teams.find(function (x) { return x.id === (prev === null || prev === void 0 ? void 0 : prev.team) && x.id !== l.team; });
            if (l.status !== 'bidding')
                return "<div><strong>".concat(money(l.bid), "</strong><br>").concat(esc((t === null || t === void 0 ? void 0 : t.name) || 'WAITING FOR BID'), "</div>");
            var card = function (team, win) { return "<section class=\"bid19 ".concat(win ? 'leader19' : '', "\"><div class=\"logo19 ").concat(win && l.team ? 'activeBid26' : '', "\" style=\"--ring26:").concat(/^#[0-9a-f]{6}$/i.test(team.color || '') ? team.color : '#ffdc72', "\" aria-label=\"").concat(esc(team.name), "\">").concat(pic(team.logo) || "<span>".concat(esc(team.short || '—'), "</span>"), "</div><small>MAX BID</small><b>").concat(Number.isFinite(team.maxBid) ? money(team.maxBid) : '—', "</b></section>"); };
            return "<div class=\"duel19\"><strong class=\"amount19\">".concat(money(l.bid), "</strong><div class=\"pair19\">").concat(leader ? card(leader, true) : '').concat(leader && other ? '<span class="vs19">VS</span>' + card(other, false) : '', "</div></div>");
        }
        function resize() { $('stage').style.transform = "scale(".concat(innerWidth / 1920, ",").concat(innerHeight / 1080, ")"); }
        onresize = resize;
        resize();
        function draw(o) {
            var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q, _r;
            if (!o)
                return;
            var l = o.live || {}, p = o.player, t = o.team, s = o.settings || {};
            var projector = document.body.classList.contains('projector');
            $('brand').textContent = o.title || 'AGCC AUCTION 2027';
            document.body.dataset.theme = (projector ? s.viewTheme : s.obsTheme) || 'emerald';
            var ae = l.event, screen = (projector ? l.screen : l.obsScreen) || 'live', enabled = (s.output || 'obs') === (projector ? 'projector' : 'obs') || s.output === 'all';
            document.body.dataset.photo35 = ((_a = s.photo35) === null || _a === void 0 ? void 0 : _a[screen]) || 'particles';
            document.body.dataset.management35 = ((_b = s.photo35) === null || _b === void 0 ? void 0 : _b.management) || 'particles';
            var isWelcome28 = screen === 'welcome' || screen === 'welcome2', welcome28 = screen === 'welcome2' ? (s.welcome28 || s.welcome20 || {}) : (s.welcome20 || {});
            (0, management_v25_js_1.updateManagement25)(s, projector, screen === 'welcome2' ? 'welcome' : screen, { esc: esc, pic: pic });
            if (screen === 'live' && audioLast !== null && (ae === null || ae === void 0 ? void 0 : ae.id) && ae.id !== audioLast) {
                (0, entry_v31_js_v_36_1.stopEntryMusic)();
                if (enabled && !localMuted) {
                    if (ae.type === 'entry') {
                        if (s.sound !== false && s.entrySound30 !== false && (projector ? s.entryWeb30 : s.entryObs30) !== false)
                            (0, entry_v31_js_v_36_1.entryMusic)((0, entry_v31_js_v_36_1.entryConfig)(s, (0, entry_v31_js_v_36_1.chooseEntry)(s, ae, projector)), function () { return (0, sound_js_1.playSound)('entry', s); }, function (msg) {
                                if (soundButton) {
                                    soundButton.title = msg;
                                    soundButton.dataset.entryAudio = msg;
                                }
                            });
                    }
                    else
                        (0, sound_js_1.playSound)(ae.type, s);
                }
                if (ae.milestone && s.milestoneEnabled !== false) {
                    flowers();
                    if (enabled && !localMuted)
                        (0, sound_js_1.playSound)('milestone', s);
                }
            }
            audioLast = (ae === null || ae === void 0 ? void 0 : ae.id) || '';
            if (screen !== 'welentry')
                (0, wel_v33_js_v_36_1.stopWel)();
            if (screen !== 'live' && screen !== 'welentry' || l.visible === false)
                (0, entry_v31_js_v_36_1.stopEntryMusic)();
            if (!isWelcome28)
                (0, welcome_v20_js_v_36_1.stopWelcome)();
            if (!['teams', 'squad', 'showcase', 'players'].includes(screen))
                (0, hologram_v22_js_1.stopHolo)();
            breakAudio((screen === 'break' && (projector || enabled) && s.sound !== false && s.breakMusic !== false) || (isWelcome28 && !!welcome28.music && enabled && s.sound !== false), isWelcome28 ? Object.assign(Object.assign({}, s), { breakUrl: welcome28.music }) : s);
            if (screen === 'break' && screenLast !== 'break' && enabled && !localMuted && s.sound !== false && s.voice !== false) {
                try {
                    var u = new SpeechSynthesisUtterance('We will be right back');
                    u.volume = ((_c = s.volume) !== null && _c !== void 0 ? _c : 80) / 100;
                    speechSynthesis.speak(u);
                }
                catch (_s) { }
            }
            screenLast = screen;
            if (screen !== 'break') {
                stopBreak14();
                (0, break_v24_js_v_25_1.stopBreak24)();
            }
            $('stage').hidden = l.visible === false;
            $('lower').hidden = !p;
            $('lower').innerHTML = p ? "".concat(playerPic(p), "<div><small>AGCC AUCTION 2027 \u00B7 ").concat(esc(l.status), "</small><h1>").concat(esc(p.name), "</h1>").concat(esc(p.category), " \u00B7 BASE ").concat(money(p.base), "</div>").concat(bidCards(o)) : '';
            if (!projector && s.obsTheme === 'black' && p)
                $('lower').innerHTML = (0, hologram_v22_js_1.biddingHolo)(o);
            if (!projector && s.obsTheme === 'purple' && p)
                $('lower').innerHTML = (0, hologram_v22_js_1.ipl)(o);
            (0, broadcast_v23_js_1.renderV23)(o, projector, screen, { esc: esc, pic: pic, money: money, playerPic: playerPic, stats: stats, bidCards: bidCards });
            var lower26 = $('lower');
            lower26.classList.toggle('live26', screen === 'live');
            if (screen === 'live' && l.status === 'bidding' && l.team) {
                var leader26 = Object.values(o.teams || {}).find(function (x) { return x.id === l.team; }) || t;
                var special26 = lower26.querySelector('.iplrow21 aside:first-child,.duel22 .winner22');
                if (special26 && leader26) {
                    special26.classList.add('activeBid26');
                    special26.style.setProperty('--ring26', /^#[0-9a-f]{6}$/i.test(leader26.color || '') ? leader26.color : '#ffdc72');
                }
            }
            var amount26 = lower26.querySelector('.amount19,.bidHolo22>strong,.iplrow21 section:nth-child(4) strong');
            var key26 = JSON.stringify([p === null || p === void 0 ? void 0 : p.id, l.bid, l.team]);
            if (amount26 && screen === 'live' && l.status === 'bidding' && l.team && lower26.dataset.bid26 !== key26) {
                amount26.animate && amount26.animate([{ transform: 'scale(.94)', opacity: .75 }, { transform: 'scale(1)', opacity: 1 }], { duration: 300 });
            }
            lower26.dataset.bid26 = key26;
            var list = Object.values(o.teams || {}).map(function (t) { return "".concat(t.short, ": ").concat(money(t.purse), " (").concat(t.count, "/").concat(t.limit, ")"); }).join('　 •　 ');
            var track = $('track');
            if (track.dataset.list !== list) {
                track.dataset.list = list;
                track.textContent = list;
                track.className = '';
                if (track.scrollWidth > 1920) {
                    track.textContent = list + '　 •　 ' + list + '　 •　 ';
                    track.className = 'scroll';
                }
            }
            if (screen !== 'showcase')
                stopShowcase();
            var board = $('screenboard');
            if (board) {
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
                        (0, wel_v33_js_v_36_1.showWel)(board, Object.assign(Object.assign({}, s.wel33), { bottom: (_e = s.photo35) === null || _e === void 0 ? void 0 : _e.welentry }), function () { return enabled && !localMuted && s.sound !== false; }, function (msg) {
                            if (soundButton) {
                                soundButton.title = msg;
                                soundButton.dataset.entryAudio = msg;
                            }
                        }, function () { return (0, sound_js_1.playSound)('entry', s); });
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
                        if ((0, overview_v27_js_1.renderOverview27)(board, o, screen, projector, { esc: esc, pic: pic, money: money })) {
                            (0, hologram_v22_js_1.stopHolo)();
                        }
                        else {
                            (0, hologram_v22_js_1.holo)(board, o, screen, projector ? 'screen' : 'obsScreen');
                            if (!projector && ['teams', 'players'].includes(screen)) {
                                board.style.background = 'transparent';
                                var arena = board.querySelector('.arena21');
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
                    var rows = ['teams', 'budget', 'squad'].includes(screen) ? Object.values(o.teams || {}).map(function (t) { return "<article>".concat(pic(t.logo), "<h3>").concat(esc(t.name), "</h3>").concat(money(t.purse), " \u00B7 ").concat(t.count, "/").concat(t.limit).concat(screen === 'squad' ? '<p>' + Object.values(o.roster || {}).filter(function (p) { return p.status === 'sold' && p.team === t.name; }).map(function (p) { return esc(p.name) + ' · ' + money(p.price); }).join('<br>') + '</p>' : '', "</article>"); }) : ['players', 'results'].includes(screen) ? Object.values(o.roster || {}).filter(function (p) { return screen !== 'results' || p.status === 'sold'; }).map(function (p) { return "<article>".concat(playerPic(p), "<h3>").concat(esc(p.name), "</h3>").concat(esc(p.category), " \u00B7 ").concat(esc(p.status), "<br>").concat(esc(p.team), " ").concat(money(p.price || p.base), "</article>"); }) : [];
                    board.innerHTML = screen === 'break' ? '<div class=breakcenter><small>' + esc(o.title || 'AGCC AUCTION') + '</small><h1>' + esc(s.breakTitle || 'BREAK') + '</h1><p>' + esc(s.breakSubtitle || 'WE WILL BE RIGHT BACK') + '</p><div class=breakbars>' + Array.from({ length: 32 }, function (_, i) { return '<i style="animation-delay:' + i * .07 + 's"></i>'; }).join('') + '</div><div class=breakticker><span>' + esc((_o = s.breakTicker) !== null && _o !== void 0 ? _o : 'AGCC AUCTION • WE WILL BE RIGHT BACK • ARATI GRAM CRICKET CARNIVAL') + '</span></div></div>' : '<h1>' + esc(screen === 'welcome' ? 'WELCOME TO AGCC AUCTION 2027' : screen === 'break' ? 'AUCTION BREAK' : screen.toUpperCase()) + '</h1>' + rows.join('');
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
            }
            var e = l.event;
            if (first) {
                first = false;
                last = (e === null || e === void 0 ? void 0 : e.id) || '';
                return;
            }
            if (!e || e.id === last)
                return;
            last = e.id;
            clearTimeout(timer);
            $('full').hidden = true;
            if (!p || !['entry', 'sold', 'unsold'].includes(e.type) || e.type === 'skip' || (e.type === 'entry' && (!s.entry || (projector ? s.entryWeb30 : s.entryObs30) === false)) || (e.type !== 'entry' && !s.result))
                return;
            var f = $('full');
            f.className = e.type;
            f.style.setProperty('--team', /^#[0-9a-f]{6}$/i.test((t === null || t === void 0 ? void 0 : t.color) || '') ? t.color : '#d9b45d');
            f.innerHTML = "".concat(playerPic(p), "<div><p>AGCC AUCTION PRO 2027</p><h2>").concat(e.type === 'entry' ? 'NEXT PLAYER' : esc(e.type.toUpperCase()), "</h2><h1>").concat(esc(p.name), "</h1><p>").concat(esc(p.category), "</p><h2>").concat(e.type === 'unsold' ? '' : money(e.type === 'entry' ? p.base : l.bid), "</h2><p>").concat(e.type === 'sold' ? pic(t === null || t === void 0 ? void 0 : t.logo) + esc(t === null || t === void 0 ? void 0 : t.name) : e.type === 'entry' ? 'BASE PRICE' : '', "</p>").concat(e.type === 'entry' ? stats(p) : '', "</div>");
            if (e.type === 'sold')
                f.insertAdjacentHTML('beforeend', '<div class=confetti>' + Array.from({ length: 48 }, function (_, i) { return "<i style=\"left:".concat(i * 137 % 100, "%;animation-delay:").concat(i % 9 / 5, "s;background:").concat(i % 2 ? '#ffd477' : 'var(--team)', "\"></i>"); }).join('') + '</div>');
            f.hidden = false;
            f.dataset.entry30 = e.id;
            var k = (0, entry_v31_js_v_36_1.chooseEntry)(s, e, projector), c = (0, entry_v31_js_v_36_1.entryConfig)(s, k);
            if (e.type === 'entry') {
                c.bottom = (_r = s.photo35) === null || _r === void 0 ? void 0 : _r.entry;
                f.dataset.shake31 = String(c.shake);
                if (k === 'holo')
                    (0, entry_v31_js_v_36_1.goldenEntry30)(f, p, e.id, c);
                else if (k !== 'normal')
                    (0, entry_v31_js_v_36_1.renderEntry)(f, p, k, c);
            }
            timer = setTimeout(function () { f.hidden = true; (0, entry_v31_js_v_36_1.stopEntryMusic)(); }, 1000 * (e.type === 'entry' ? c.duration : s.resultDuration || 6));
        }
        var breakTimer14, breakIndex14 = 0, breakKey14 = '', memberTimer14, memberKey14 = '', memberIndex14 = 0;
        function stopBreak14() { clearInterval(breakTimer14); breakTimer14 = null; breakKey14 = ''; breakIndex14 = 0; }
        function updateBreak14(s) {
            var photos = Object.values(s.breakPhotos || {}).filter(function (x) { return pic(x); }), key = JSON.stringify([photos, s.breakPhotoOn, s.breakPhotoInterval, s.breakPhotoEffect]);
            var center = document.querySelector('.breakcenter'), ticker = center === null || center === void 0 ? void 0 : center.querySelector('.breakticker span');
            if (ticker)
                ticker.style.animationDuration = Math.max(5, Math.min(60, +s.breakSpeed || 20)) + 's';
            if (!center)
                return;
            if (!photos.length || s.breakPhotoOn === false) {
                stopBreak14();
                return;
            }
            center.classList.add('withPhoto14');
            var box = document.createElement('div');
            box.id = 'breakPhoto14';
            center.prepend(box);
            function paint() {
                var el = $('breakPhoto14');
                if (el) {
                    el.innerHTML = pic(photos[breakIndex14 % photos.length]);
                    el.firstElementChild.className = 'photoEffect14 ' + (['flip', 'slide', 'fade', 'zoom'].includes(s.breakPhotoEffect) ? s.breakPhotoEffect : 'flip');
                }
            }
            if (key !== breakKey14) {
                stopBreak14();
                breakKey14 = key;
                breakTimer14 = setInterval(function () { breakIndex14++; paint(); }, 1000 * Math.max(3, +s.breakPhotoInterval || 5));
            }
            paint();
        }
        function updateMember(s, projector) {
            var _a;
            var on = projector ? s.memberOn : s.memberObs;
            var members = Object.values(s.members || {}).filter(function (m) { return m.name; }), key = JSON.stringify([on, members, s.memberInterval]);
            if (key === memberKey14)
                return;
            memberKey14 = key;
            clearInterval(memberTimer14);
            memberIndex14 = 0;
            (_a = $('management14')) === null || _a === void 0 ? void 0 : _a.remove();
            if (on === false || !members.length)
                return;
            var box = document.createElement('div');
            box.id = 'management14';
            $('stage').append(box);
            function paint() { var m = members[memberIndex14 % members.length]; box.innerHTML = pic(m.photo) + '<div><b>' + esc(m.name) + '</b><small>' + esc(m.role) + '</small></div>'; }
            paint();
            memberTimer14 = setInterval(function () { memberIndex14++; paint(); }, 1000 * Math.max(5, +s.memberInterval || 10));
        }
        var management_v25_js_1 = require("./management-v25.js");
        window.agPoll(draw, config_js_1.config.databaseURL);
    };
    try {
        require("overlay-v19");
    }
    catch (e) {
        window.agStatus("Startup error: " + e.message);
    }
})();
