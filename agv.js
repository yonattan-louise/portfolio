'use strict';
const $ = id => document.getElementById(id);
const ids = ['steer', 'speed', 'length', 'track', 'progress'];
const defaults = [30, 1.5, 1.2, .8, 45];
let playing = false, frame = 0, last = null;
const rad = Math.PI / 180;
const num = id => Number($(id).value);
function draw() {
    const delta = num('steer'), s = num('speed'), L = num('length'), B = num('track'), q = num('progress') / 100, d = delta * rad, v = s * Math.cos(d), w = s * Math.sin(d) / L, R = Math.abs(w) > 1e-9 ? v / w : Infinity, vl = v - B * w / 2, vr = v + B * w / 2;
    const duration = Math.min(3.5, Math.abs(w) > 1e-9 ? 1.8 / Math.abs(w) : 3.5), t = q * duration;
    const pose = t => Math.abs(w) > 1e-9 ? [-R * (1 - Math.cos(w * t)), -R * Math.sin(w * t)] : [0, -v * t];
    const points = Array.from({ length: 101 }, (_, i) => pose(i * duration / 100));
    const p = pose(t);
    const theta = w * t;
    const includeICC = Number.isFinite(R) && Math.abs(R) < Math.max(4, L * 3);
    const xs = points.map(p => p[0]), ys = points.map(p => p[1]);
    if (includeICC) {
        xs.push(-R);
        ys.push(0);
    }
    const minX = Math.min(...xs) - Math.max(L, B) * 1.1, maxX = Math.max(...xs) + Math.max(L, B) * 1.1, minY = Math.min(...ys) - L * 1.2, maxY = Math.max(...ys) + L * .8;
    const scale = Math.min(350 / (maxX - minX), 250 / (maxY - minY));
    const ox = 210 - (minX + maxX) * scale / 2, oy = 160 - (minY + maxY) * scale / 2;
    const pt = p => [ox + p[0] * scale, oy + p[1] * scale];
    const path = points.map((p, i) => `${i ? 'L' : 'M'}${pt(p).join(' ')}`).join(' ');
    const a = pt(p), start = pt([0, 0]), icc = pt([-R, 0]);
    const base = Math.max(16, Math.min(50, L * scale)), half = Math.max(9, Math.min(24, B * scale / 2));
    function arrow(x, y, dx, dy, color) { const n = Math.hypot(dx, dy); if (n < .5)
        return ''; const ex = x + dx, ey = y + dy, ux = dx / n, uy = dy / n; return `<path d="M${x} ${y} L${ex} ${ey} M${ex - ux * 6 - uy * 3} ${ey - uy * 6 + ux * 3} L${ex} ${ey} L${ex - ux * 6 + uy * 3} ${ey - uy * 6 - ux * 3}" stroke="${color}" stroke-width="2" fill="none"/>`; }
    ;
    for (const type of ['tri', 'diff']) {
        let html = '';
        for (let x = 20; x < 420; x += 25)
            html += `<path d="M${x} 0V320" stroke="var(--theme-grid)" opacity=".35"/>`;
        for (let y = 10; y < 320; y += 25)
            html += `<path d="M0 ${y}H420" stroke="var(--theme-grid)" opacity=".35"/>`;
        html += `<path d="${path}" stroke="var(--theme-accent)" stroke-width="2.5" stroke-dasharray="6 5" fill="none"/><circle cx="${start[0]}" cy="${start[1]}" r="4" fill="var(--theme-wheel)"/><text x="${start[0] + 7}" y="${start[1] + 16}" fill="var(--theme-wheel)" font-size="11">Start</text>`;
        if (includeICC) {
            html += `<path d="M${icc.join(' ')} L${a.join(' ')}" stroke="var(--theme-amber)" stroke-dasharray="4 4"/><circle cx="${icc[0]}" cy="${icc[1]}" r="4" fill="var(--theme-amber)"/><text x="${icc[0]}" y="${icc[1] + 16}" fill="var(--theme-amber)" font-size="11" text-anchor="middle">ICC</text><text x="${(icc[0] + a[0]) / 2}" y="${(icc[1] + a[1]) / 2 - 6}" fill="var(--theme-amber)" font-size="12">R</text>`;
        }
        html += `<g transform="translate(${a.join(' ')}) rotate(${-theta / rad})"><rect x="${-half - 5}" y="${-base - 8}" width="${2 * half + 10}" height="${base + 20}" rx="6" fill="var(--theme-vehicle)" stroke="var(--theme-outline)"/><rect x="${-half - 5}" y="-10" width="10" height="20" rx="2" fill="var(--theme-wheel)"/><rect x="${half - 5}" y="-10" width="10" height="20" rx="2" fill="var(--theme-wheel)"/>`;
        if (type === 'tri') {
            html += `<g transform="translate(0 ${-base}) rotate(${-delta})"><rect x="-5" y="-10" width="10" height="20" rx="2" fill="var(--theme-green)"/>${arrow(0, -10, 0, -s * 12, 'var(--theme-green)')}<text x="8" y="-18" font-size="11" fill="var(--theme-green)">vₛ</text></g>`;
        }
        else {
            html += arrow(-half, 0, 0, -vl * 18, 'var(--theme-green)') + arrow(half, 0, 0, -vr * 18, 'var(--theme-green)') + `<text x="${-half - 9}" y="-18" text-anchor="end" font-size="11" fill="var(--theme-green)">vL</text><text x="${half + 9}" y="-18" font-size="11" fill="var(--theme-green)">vR</text>`;
        }
        html += `<circle r="4" fill="var(--theme-accent)"/>${arrow(0, 0, 0, -v * 19, 'var(--theme-accent)')}<text x="7" y="-13" font-size="12" fill="var(--theme-accent)">v</text></g>`;
        if (Math.abs(w) > 1e-9) {
            const cx = a[0], cy = a[1], sign = Math.sign(w), r = 22, ang = -sign * 1.4, ex = cx + r * Math.cos(ang), ey = cy + r * Math.sin(ang);
            html += `<path d="M${cx + r} ${cy} A${r} ${r} 0 0 ${sign > 0 ? 0 : 1} ${ex} ${ey}" stroke="var(--theme-amber)" stroke-width="1.8" fill="none"/>` + arrow(ex - Math.sin(ang) * sign * 5, ey + Math.cos(ang) * sign * 5, Math.sin(ang) * sign * 5, -Math.cos(ang) * sign * 5, 'var(--theme-amber)') + `<text x="${cx + 27}" y="${cy + 4}" font-size="12" fill="var(--theme-amber)">ω</text>`;
        }
        $(type).innerHTML = html;
    }
    $('steerOut').textContent = delta + '°';
    $('speedOut').textContent = s.toFixed(1) + ' m/s';
    $('lengthOut').textContent = L.toFixed(1) + ' m';
    $('trackOut').textContent = B.toFixed(1) + ' m';
    $('progressOut').textContent = t.toFixed(2) + ' s';
    $('radius').textContent = s === 0 ? '—' : Number.isFinite(R) ? R.toFixed(2) + ' m' : '∞';
    $('linear').textContent = v.toFixed(2) + ' m/s';
    $('angular').textContent = w.toFixed(2) + ' rad/s';
    $('left').textContent = vl.toFixed(2) + ' m/s';
    $('right').textContent = vr.toFixed(2) + ' m/s';
}
function stop() { playing = false; cancelAnimationFrame(frame); last = null; $('play').textContent = 'Play motion'; }
function tick(now) { if (!playing)
    return; if (last !== null) {
    const w = num('speed') * Math.sin(num('steer') * rad) / num('length');
    const duration = Math.min(3.5, Math.abs(w) > 1e-9 ? 1.8 / Math.abs(w) : 3.5);
    let q = num('progress') + (now - last) / (duration * 10);
    if (q >= 100) {
        $('progress').value = 100;
        draw();
        stop();
        return;
    }
    $('progress').value = q;
} last = now; draw(); frame = requestAnimationFrame(tick); }
ids.forEach(id => $(id).addEventListener('input', () => { stop(); draw(); }));
$('play').addEventListener('click', () => { if (playing) {
    stop();
    return;
} if (num('progress') >= 100)
    $('progress').value = 0; playing = true; $('play').textContent = 'Pause'; frame = requestAnimationFrame(tick); });
$('reset').addEventListener('click', () => { stop(); ids.forEach((id, i) => $(id).value = defaults[i]); draw(); });
draw();
