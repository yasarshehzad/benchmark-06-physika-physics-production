// E06 showcase — tabs, matched-still scrubber, log-scaled bake-time bars. No dependencies.
(function () {
  const tabs = Array.from(document.querySelectorAll('.tab'));
  const panels = Array.from(document.querySelectorAll('.panel'));
  function activate(id, push) {
    const tab = tabs.find((t) => t.dataset.tab === id) || tabs[0];
    const key = tab.dataset.tab;
    tabs.forEach((t) => { const on = t === tab; t.classList.toggle('active', on); t.setAttribute('aria-selected', on ? 'true' : 'false'); });
    panels.forEach((p) => p.classList.toggle('active', p.id === 'panel-' + key));
    if (push) history.replaceState(null, '', '#tab-' + key);
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
  }
  tabs.forEach((t) => t.addEventListener('click', () => activate(t.dataset.tab, true)));
  document.querySelectorAll('[data-goto]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); activate(a.dataset.goto, true); }));
  const fromHash = () => { const m = /^#tab-([a-z]+)/.exec(location.hash); if (m) activate(m[1], false); };
  window.addEventListener('hashchange', fromHash);
  fromHash();

  // ---- A: matched-still scrubber
  const frames = [1, 24, 34, 48, 72];
  const pad = (n) => String(n).padStart(4, '0');
  const slider = document.getElementById('aFrame');
  if (slider) {
    slider.addEventListener('input', () => {
      const f = frames[Number(slider.value)];
      document.getElementById('aPhys').src = 'media/a/physika_' + pad(f) + '.jpg';
      document.getElementById('aBlend').src = 'media/a/blender_' + pad(f) + '.jpg';
      document.getElementById('aPhysF').textContent = f;
      document.getElementById('aBlendF').textContent = f;
    });
    // preload the other frames so scrubbing is instant
    frames.forEach((f) => { for (const e of ['physika', 'blender']) { const im = new Image(); im.src = 'media/a/' + e + '_' + pad(f) + '.jpg'; } });
  }

  // ---- D: log-scaled bake time bars
  const host = document.getElementById('dBars');
  if (host) {
    const rows = [
      { n: '100', p: 0.0649, b: 0.0359 },
      { n: '1,000', p: 0.1437, b: 0.3916 },
      { n: '10,000', p: 0.9010, b: 6.4049 },
    ];
    const max = Math.log10(10); // 10 s ceiling
    const w = (s) => Math.max(3, Math.round(100 * Math.log10(1 + s * 8) / max));
    host.innerHTML = rows.map((r) => (
      '<div class="bar-row"><span>Physika ' + r.n + '</span>' +
      '<div class="bar-track"><div class="bar-fill" style="width:' + w(r.p) + '%"></div></div>' +
      '<span class="v">' + r.p.toFixed(r.p < 1 ? 3 : 2) + ' s</span></div>' +
      '<div class="bar-row"><span>Blender ' + r.n + '</span>' +
      '<div class="bar-track"><div class="bar-fill b" style="width:' + w(r.b) + '%"></div></div>' +
      '<span class="v">' + r.b.toFixed(r.b < 1 ? 3 : 2) + ' s</span></div>'
    )).join('');
  }
})();
