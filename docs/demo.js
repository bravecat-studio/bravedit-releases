// 제목의 단어를 지우면 아래 타임라인에서 그 구간이 잘린다. 스크립트가 없어도 제목은 그대로 읽힌다.
(() => {
  const strip = document.querySelector('.strip');
  const words = [...document.querySelectorAll('h1 .w')];
  const track = strip.querySelector('.track');
  const out = strip.querySelector('output');
  const button = strip.querySelector('button');
  const label = button.dataset;
  const parts = [];
  words.forEach((w) => {
    if (w.dataset.gap) parts.push({ s: +w.dataset.gap, quiet: true, cut: false });
    parts.push({ s: +w.dataset.s, word: w, filler: w.classList.contains('filler'), cut: false });
  });
  const total = parts.reduce((n, p) => n + p.s, 0);
  parts.forEach((p) => {
    p.clip = document.createElement('div');
    p.clip.className = 'clip' + (p.quiet ? ' quiet' : '');
    p.clip.style.setProperty('--s', p.s / total);
    const name = document.createElement('b');
    name.textContent = p.word ? p.word.textContent.trim() : '\u00a0';
    p.clip.append(name, document.createElement('i'));
    track.append(p.clip);
  });
  const untouched = () => parts.every((p) => !p.cut);
  const draw = () => {
    let left = 0;
    parts.forEach((p) => {
      p.clip.classList.toggle('gone', p.cut);
      if (p.word) p.word.classList.toggle('cut', p.cut);
      if (!p.cut) left += p.s;
    });
    out.textContent = `${total.toFixed(1)}${label.unit} → ${left.toFixed(1)}${label.unit}`;
    button.textContent = untouched() ? label.trim : label.restore;
  };
  const trim = () => { parts.forEach((p) => { p.cut = !!(p.quiet || p.filler); }); draw(); };
  words.forEach((w) => w.addEventListener('click', () => {
    const p = parts.find((x) => x.word === w);
    p.cut = !p.cut;
    draw();
  }));
  button.addEventListener('click', () => {
    if (untouched()) trim();
    else { parts.forEach((p) => { p.cut = false; }); draw(); }
  });
  draw();
  strip.hidden = false;
  setTimeout(() => { if (untouched()) trim(); }, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 1400);
})();
