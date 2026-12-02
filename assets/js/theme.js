(() => { const key = 'portfolio-theme'; const root = document.documentElement; function apply(value) { const theme = value === 'light' ? 'light' : 'dark'; root.dataset.theme = theme; const meta = document.querySelector('meta[name="theme-color"]'); if (meta)
    meta.content = theme === 'dark' ? '#0b111c' : '#f7f9fc'; document.querySelectorAll('.theme-toggle').forEach(b => { b.hidden = false; b.setAttribute('aria-pressed', String(theme === 'dark')); b.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'); b.querySelector('.theme-label').textContent = theme === 'dark' ? 'Light mode' : 'Dark mode'; }); } let saved; try {
    saved = localStorage.getItem(key);
}
catch (e) { } apply(saved); document.addEventListener('DOMContentLoaded', () => { apply(root.dataset.theme); document.querySelectorAll('.theme-toggle').forEach(b => b.addEventListener('click', () => { const next = root.dataset.theme === 'dark' ? 'light' : 'dark'; apply(next); try {
    localStorage.setItem(key, next);
}
catch (e) { } })); }); window.addEventListener('storage', e => { if (e.key === key)
    apply(e.newValue); }); })();
