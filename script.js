{
  // Rings for the small Band Finder sketch: [metal, photo, description]
  const rings = [
    ['Gold', 'ceo-1', 'Gold ring with beveled edges'],
    ['Black', 'cowboy', 'Black ring with a wood inlay'],
    ['Silver', 'hero', 'Silver ring'],
    ['Black', 'baller', 'Black ring with beveled edges'],
    ['Silver', 'rockstar', 'Silver ring with a black inside'],
    ['Gold', 'publicist', 'Gold ring with a black inside'],
    ['Black', 'zeppelin', 'Black ring with polished edges'],
    ['Gold', 'baron', 'Gold ring with a wood inside'],
  ];
  const field = document.querySelector('.rings');
  const chips = document.querySelector('.chips');
  const count = document.querySelector('#count');

  field.innerHTML = rings.map(([metal, file, alt]) =>
    `<img loading="lazy" src="img/rings/${file}.webp" alt="${alt}" data-metal="${metal}">`).join('');

  const names = ['All', ...new Set(rings.map(r => r[0]))];
  chips.innerHTML = names.map(n => `<button type="button" id="metal-${n.toLowerCase()}">${n}</button>`).join('');

  const pick = name => {
    let shown = 0;
    for (const b of chips.children) b.setAttribute('aria-pressed', b.textContent === name);
    for (const s of field.children) {
      const on = name === 'All' || s.dataset.metal === name;
      s.classList.toggle('off', !on);
      s.setAttribute('aria-hidden', !on);
      if (on) shown++;
    }
    count.textContent = `Showing ${shown} of ${rings.length} rings`;
  };
  chips.addEventListener('click', e => { if (e.target.matches('button')) pick(e.target.textContent); });
  pick('All');
}

{
  const $ = s => document.querySelector(s);
  document.documentElement.classList.add('js');
  const cards = [...document.querySelectorAll('.card')];
  const look = $('#look');
  let current = null;

  for (const c of cards) {
    const b = c.querySelector('.look');
    b.setAttribute('aria-label', `See details: ${c.dataset.title}`);
    b.onclick = () => {
      current = c;
      $('#look-title').textContent = c.dataset.title;
      $('#look-for').textContent = c.querySelector('.for').textContent;
      $('#look-body').append(c.querySelector('.detail'));
      look.showModal();
    };
  }
  look.addEventListener('close', () => { current.append($('#look-body .detail')); current = null; });
  look.addEventListener('click', e => { if (e.target === look || e.target.matches('.close')) look.close(); });

  $('.filters').addEventListener('click', e => {
    const f = e.target.dataset.f;
    if (!f) return;
    for (const b of e.currentTarget.children) b.setAttribute('aria-pressed', b === e.target);
    for (const c of cards) c.hidden = f !== 'all' && !c.dataset.kind.split(' ').includes(f);
    $('.grid').classList.toggle('even', f !== 'all');
  });
}
