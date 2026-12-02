const svg = document.getElementById('trace'), ns = 'http://www.w3.org/2000/svg';
function el(tag, attrs, content) { const n = document.createElementNS(ns, tag); Object.entries(attrs).forEach(([k, v]) => n.setAttribute(k, v)); if (content !== undefined)
    n.textContent = content; svg.append(n); return n; }
const x = t => 112 + t * 68;
for (let t = 0; t <= 10; t++) {
    el('line', { x1: x(t), x2: x(t), y1: 15, y2: 220, stroke: 'currentColor', opacity: .14, 'stroke-dasharray': '3 4' });
    el('text', { x: x(t), y: 240, fill: 'currentColor', 'text-anchor': 'middle', 'font-size': 12 }, t);
}
const lanes = [['Task A', 'task', '#3b82f6', [[0, 2], [5, 2]]], ['Task B', 'task', '#14b8a6', [[2, 1.2], [3.7, 1.3], [9, 1]]], ['IRQ', 'irq', '#f59e0b', [[3.2, .5], [8.5, .5]]], ['CPU sleep', 'power', '#8b5cf6', [[7, 1.5]]]];
lanes.forEach(([name, type, color, spans], i) => { let y = 26 + i * 48; el('text', { x: 100, y: y + 18, fill: 'currentColor', 'text-anchor': 'end', 'font-size': 13 }, name); el('rect', { x: x(0), y, width: 680, height: 26, rx: 4, fill: 'currentColor', opacity: .06 }); spans.forEach(([start, duration]) => { let rect = el('rect', { x: x(start), y, width: duration * 68, height: 26, rx: 4, fill: color, class: 'event', 'data-type': type }); let title = document.createElementNS(ns, 'title'); title.textContent = name + ': ' + start + '–' + (start + duration) + ' ms'; rect.append(title); }); });
el('text', { x: 452, y: 256, fill: 'currentColor', 'text-anchor': 'middle', 'font-size': 11 }, 'Time (ms)');
const descriptions = { all: 'Combined view of scheduling, interrupts and CPU power-state transitions.', task: 'Context-switch events help reconstruct which task is executing over time.', irq: 'Interrupt events reveal asynchronous activity that interrupts normal execution.', power: 'Sleep and wake-up events help reconstruct processor idle periods.' };
document.querySelectorAll('[data-filter]').forEach(b => b.addEventListener('click', () => { const filter = b.dataset.filter; document.querySelectorAll('[data-filter]').forEach(c => c.setAttribute('aria-pressed', String(c === b))); document.querySelectorAll('.event').forEach(e => e.classList.toggle('dim', filter !== 'all' && e.dataset.type !== filter)); document.getElementById('explanation').textContent = descriptions[filter]; }));
