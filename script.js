{
  // Rings for the small Band Finder sketch: [metal, light edge, main colour, shadow, inlay colour]
  const rings = [
    ['Gold', '#ffe9ae', '#d9a441', '#8d611a', null],
    ['Black', '#6d7274', '#2a2e30', '#0d0f10', '#ff4a26'],
    ['Silver', '#ffffff', '#b9c1c4', '#707a7e', null],
    ['Black', '#6d7274', '#2a2e30', '#0d0f10', '#a86b3c'],
    ['Silver', '#ffffff', '#b9c1c4', '#707a7e', '#1f7a72'],
    ['Gold', '#ffe9ae', '#d9a441', '#8d611a', '#5b3218'],
    ['Black', '#6d7274', '#2a2e30', '#0d0f10', null],
    ['Silver', '#ffffff', '#b9c1c4', '#707a7e', '#6b4a2e'],
  ];
  const field = document.querySelector('.rings');
  const chips = document.querySelector('.chips');
  const count = document.querySelector('#count');

  field.innerHTML = rings.map(([metal, light, main, dark, inlay], i) => `
    <svg viewBox="0 0 120 120" role="img" aria-label="${metal} ring${inlay ? ' with inlay' : ''}" data-metal="${metal}">
      <defs><linearGradient id="g${i}" x1="0" x2="1"><stop offset="0" stop-color="${dark}"/><stop offset=".3" stop-color="${light}"/><stop offset=".55" stop-color="${main}"/><stop offset="1" stop-color="${dark}"/></linearGradient></defs>
      <g transform="rotate(${i % 2 ? 16 : -16} 60 60)">
        <path d="M14 46v26a46 30 0 0 0 92 0V46z" fill="url(#g${i})"/>
        ${inlay ? `<path d="M14 55v9a46 30 0 0 0 92 0v-9a46 30 0 0 1-92 0z" fill="${inlay}"/>` : ''}
        <ellipse cx="60" cy="46" rx="46" ry="30" fill="${light}"/>
        <ellipse cx="60" cy="47" rx="40" ry="25" fill="${dark}"/>
        <path d="M20 47a40 25 0 0 1 80 0a40 18 0 0 0-80 0z" fill="${main}"/>
        <ellipse cx="60" cy="53" rx="37" ry="19" fill="#fff"/>
      </g>
    </svg>`).join('');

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
