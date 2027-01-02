// Draws the ribbon behind the page openings: fine lines between two edges that cross, following the logo's curve.
const A = [[1090, -80], [1090, 260], [1330, 300], [1120, 480], [910, 660], [1000, 760], [940, 1000]];
const B = [[1560, -80], [1560, 340], [1130, 240], [930, 440], [730, 640], [620, 760], [500, 1000]];
const COUNT = 64;
const mix = (a, b, t) => a + (b - a) * t;

function line(t) {
  const [start, ...rest] = A.map(([x, y], i) => `${Math.round(mix(x, B[i][0], t))},${Math.round(mix(y, B[i][1], t))}`);
  return `M${start}C${rest.join(' ')}`;
}

/** The ribbon as an SVG. With `live`, a few calls travel along it. */
export function ribbon(live) {
  const lines = Array.from({ length: COUNT }, (_, i) => {
    const t = i / (COUNT - 1);
    // Lighter at one edge, as if lit from the right.
    return `<path d="${line(t)}" opacity="${(0.22 + 0.68 * t ** 1.6).toFixed(2)}"/>`;
  }).join('');
  const calls = [0.06, 0.24, 0.41, 0.6, 0.78, 0.95]
    .map((t, i) => `<path pathLength="1" d="${line(t)}" style="animation-delay:-${(i * 2.3).toFixed(1)}s"/>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 900" preserveAspectRatio="xMaxYMid slice" fill="none"${live ? ' class="ribbon" aria-hidden="true"' : ''}>`
    + '<defs><linearGradient id="ribbonInk" gradientUnits="userSpaceOnUse" x1="1300" y1="0" x2="700" y2="900">'
    + '<stop stop-color="#a9c1ff"/><stop offset=".45" stop-color="#2e6bff"/><stop offset="1" stop-color="#1b4fd6"/></linearGradient></defs>'
    + `<g stroke="url(#ribbonInk)" stroke-width="1.5">${lines}</g>${live ? `<g class="calls">${calls}</g>` : ''}</svg>`;
}
