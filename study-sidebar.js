(() => {
    const links = [...document.querySelectorAll('.study-side .toc a, .side .toc a')];
    const sections = links.map(a => document.getElementById(a.hash.slice(1)));
    if (!links.length || sections.some(s => !s))
        return;
    function select(index) {
        links.forEach((a, i) => { a.classList.toggle('active', i === index); if (i === index)
            a.setAttribute('aria-current', 'location');
        else
            a.removeAttribute('aria-current'); });
    }
    const header = document.querySelector('body > header');
    function measureHeader() {
        if (header && header.classList.contains('case-header')) {
            document.documentElement.style.setProperty('--case-header-height', `${header.offsetHeight}px`);
        }
    }
    function update() {
        measureHeader();
        const offset = header && getComputedStyle(header).position === 'sticky' ? header.getBoundingClientRect().bottom + 32 : 64;
        let index = 0;
        sections.forEach((s, i) => { if (s.getBoundingClientRect().top <= offset)
            index = i; });
        if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4)
            index = sections.length - 1;
        select(index);
    }
    let queued = false;
    function schedule() { if (!queued) {
        queued = true;
        requestAnimationFrame(() => { queued = false; update(); });
    } }
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('load', schedule);
    window.addEventListener('hashchange', schedule);
    document.addEventListener('toggle', schedule, true);
    if (header && typeof ResizeObserver !== 'undefined') {
        new ResizeObserver(schedule).observe(header);
    }
    update();
})();
