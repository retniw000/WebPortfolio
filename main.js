// Hero circuit: three switches into an OR gate that lights a lamp.
(function () {
    const switches = Array.from(document.querySelectorAll('.switch'));
    const inputWires = Array.from(document.querySelectorAll('.wire.live[data-in]'));
    const outWire = document.querySelector('.wire.live.out');
    const lamp = document.querySelector('.lamp');
    if (!switches.length || !lamp) return;

    const state = switches.map(() => false);

    function render() {
        switches.forEach((sw, i) => sw.setAttribute('aria-checked', String(state[i])));
        inputWires.forEach(w => w.classList.toggle('on', state[Number(w.dataset.in)]));
        const out = state.some(Boolean);
        outWire.classList.toggle('on', out);
        lamp.classList.toggle('on', out);
    }

    function toggle(i) {
        state[i] = !state[i];
        render();
    }

    switches.forEach((sw, i) => {
        sw.addEventListener('click', () => toggle(i));
        sw.addEventListener('keydown', e => {
            if (e.key === ' ' || e.key === 'Enter') {
                e.preventDefault();
                toggle(i);
            }
        });
    });

    // Page-load: flip the switches on one by one.
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
        state.fill(true);
        render();
        return;
    }
    render();
    switches.forEach((_, i) => {
        setTimeout(() => { state[i] = true; render(); }, 600 + i * 350);
    });
})();
