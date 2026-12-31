// Paper marigolds. Three places use them:
//   1. buds on the hill in the opening scene, which open as you scroll
//   2. loose petals that drift down into the survey section
//   3. the toran (door garland) above "Then the door on the flyer opens"
{
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // One frilly ring: a circle whose edge is made of small round bumps.
  function frill(radius, bumps, turn) {
    const at = i => {
      const a = (i / bumps) * Math.PI * 2 + turn;
      return (Math.cos(a) * radius).toFixed(1) + ' ' + (Math.sin(a) * radius).toFixed(1);
    };
    const r = (radius * Math.PI / bumps * 1.08).toFixed(1);
    let d = 'M' + at(0);
    for (let i = 1; i <= bumps; i++) d += `A${r} ${r} 0 0 1 ${at(i)}`;
    return d + 'z';
  }
  // A marigold is five of those rings stacked, big to small. Radius is 30.
  const RINGS = [[27, 13, 0], [22, 12, .3], [16.5, 10, .1], [11, 8, .4], [5.5, 6, 0]];
  const COLOURS = {
    orange: ['#c94f0e', '#ea6a17', '#f98425', '#ff9f3a', '#ffc062'],
    yellow: ['#dd8500', '#f5a10c', '#ffb924', '#ffcd48', '#ffe38a']
  };
  const head = colour => RINGS.map(([r, n, t], i) =>
    `<path class="ring" style="--i:${i}" fill="${COLOURS[colour][i]}" d="${frill(r, n, t)}"/>`).join('');

  // ---- 1. The hill ----
  // [x, stem height, size, colour]. The scene is 1600 wide and the house stands in the middle.
  const GARDEN = [
    [36, 40, 1, 'yellow'], [104, 62, 1.15, 'orange'], [168, 34, .85, 'yellow'], [262, 52, 1.1, 'orange'], [322, 30, .8, 'yellow'],
    [392, 58, 1.1, 'yellow'], [446, 34, .9, 'orange'], [500, 66, 1.2, 'orange'], [548, 36, 1, 'yellow'], [594, 54, 1.1, 'orange'], [636, 22, .8, 'yellow'],
    [966, 22, .8, 'orange'], [1006, 52, 1.1, 'yellow'], [1054, 34, 1, 'orange'], [1102, 68, 1.2, 'yellow'], [1156, 36, .9, 'orange'], [1212, 56, 1.1, 'orange'],
    [1282, 32, .85, 'yellow'], [1344, 54, 1.1, 'orange'], [1436, 34, .85, 'yellow'], [1500, 60, 1.15, 'yellow'], [1566, 40, 1, 'orange']
  ];
  const garden = document.getElementById('garden');
  garden.innerHTML = GARDEN.map(([x, tall, size, colour], i) => {
    const ground = 622 + 46 * ((x - 800) / 800) ** 2;   // the curve of the hill
    const top = ground - tall;
    const lean = i % 2 ? 7 : -7;
    return `<g class="plant" style="--late:${((i * 7) % 11) / 11};--sway:${(i * 1.3) % 5}s">
      <path d="M${x} ${ground + 6}Q${x + lean} ${ground - tall / 2} ${x} ${top}" stroke="#2f6b4f" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path fill="#3c8460" d="M${x} ${ground}q${lean * 3} -4 ${lean * 4} -24q${-lean * 4} 2 ${-lean * 4} 24zM${x} ${ground - 2}q${-lean * 3} -2 ${-lean * 4} -18q${lean * 4} 0 ${lean * 4} 18z"/>
      <g transform="translate(${x} ${top}) scale(${size})">
        <path fill="#3c8460" d="M-9 -4h18q-1 15-9 18-8-3-9-18z"/><g class="head">${head(colour)}</g>
      </g></g>`;
  }).join('');

  // ---- 2. Falling petals ----
  // [start across %, how far it falls, sideways drift, turns, size]. They keep to the right, clear of the words.
  const PETALS = [[60, 300, 50, 1.2, 14], [66, 380, 70, -1.3, 16], [72, 620, -50, 1.8, 20],
    [79, 460, 60, -1.1, 14], [84, 760, 30, 2.2, 22], [90, 540, -50, -1.6, 17], [95, 960, -60, 1.5, 19]];
  const petals = document.getElementById('petals');
  petals.innerHTML = PETALS.map(([x, fall, drift, turns, size], i) =>
    `<i style="left:${x}%;width:${size}px;--fall:${fall}px;--drift:${drift}px;--turn:${turns}turn;background:${COLOURS[i % 3 ? 'orange' : 'yellow'][2 + i % 2]}"></i>`).join('');

  // ---- 3. The toran ----
  // One swag is 180 wide: flowers along a hanging curve, then a drop of flowers and a mango leaf.
  const swag = [];
  for (let i = 0; i <= 8; i++) {
    const t = i / 8;
    swag.push([t * 180, 12 + 200 * t * (1 - t), i % 2 ? 'yellow' : 'orange', .5]);
  }
  for (let i = 1; i <= 3; i++) swag.push([0, 12 + i * 25, i % 2 ? 'yellow' : 'orange', .46]);
  const leaf = 'M0 98q17 26 0 58q-17-32 0-58z';
  const tile = `<svg viewBox="0 0 180 170" width="180" height="170">
    <path d="M0 12Q90 112 180 12" fill="none" stroke="#7a3b12" stroke-width="2"/>
    ${[0, 180].map(x => `<path transform="translate(${x})" fill="#3c8460" d="${leaf}"/>`).join('')}
    ${swag.concat(swag.slice(9).map(([, y, c, s]) => [180, y, c, s])).map(([x, y, c, s]) =>
      `<use href="#mg-${c}" transform="translate(${x} ${y.toFixed(1)}) scale(${s})"/>`).join('')}</svg>`;
  const toran = document.getElementById('toran');
  toran.innerHTML = `<svg width="0" height="0"><defs>${['orange', 'yellow'].map(c => `<g id="mg-${c}">${head(c)}</g>`).join('')}</defs></svg>`
    + tile.repeat(16);

  // ---- Scrolling ----
  // --open goes 0 to 1 while the opening scene leaves the screen; --drop follows a little longer for the petals.
  // Both depend only on the scroll position, so scrolling back up closes the flowers again.
  const root = document.documentElement;
  const limit = n => Math.min(1, Math.max(0, n));
  let waiting = false;
  function update() {
    waiting = false;
    const y = scrollY / innerHeight;
    root.style.setProperty('--open', limit(y / .45).toFixed(3));
    root.style.setProperty('--drop', limit((y - .1) / 1.5).toFixed(3));
  }
  if (calm) {
    root.style.setProperty('--open', 1);
    root.style.setProperty('--drop', .5);
  } else {
    addEventListener('scroll', () => { if (!waiting) { waiting = true; requestAnimationFrame(update); } }, { passive: true });
    update();
  }
}
