// Ends the logo intro that index.html starts: the big logo flies into the header and the page appears.
const wait = (ms) =>
  new Promise((resolve) => {
    setTimeout(resolve, ms);
  });

async function run() {
  const root = document.documentElement;
  const cover = document.getElementById('ld');
  const finish = () => {
    root.classList.remove('intro', 'intro-out');
    cover?.remove();
  };
  if (!cover || !root.classList.contains('intro')) {
    finish();
    return;
  }

  // Let the logo finish drawing, and give the first pictures a moment to arrive.
  const pictures = [...document.querySelectorAll('img[fetchpriority="high"]')].map((img) =>
    img.decode().catch(() => {}),
  );
  await Promise.all([
    wait(Math.max(0, 1800 - (performance.now() - Number(root.dataset.t0 || 0)))),
    Promise.race([Promise.all([...pictures, document.fonts.ready]), wait(3200)]),
  ]);

  const logo = cover.querySelector('svg');
  const target = document.querySelector('.nav-logo svg');
  if (!target || root.classList.contains('intro-out')) {
    finish();
    return;
  }
  const from = logo.getBoundingClientRect();
  const to = target.getBoundingClientRect();
  const ink = getComputedStyle(target).color;
  root.classList.add('intro-out');
  logo.style.transform = `translate(${to.left - from.left}px, ${to.top - from.top}px) scale(${to.width / from.width})`;
  logo.style.transition = 'transform .76s cubic-bezier(.65,0,.2,1), stroke .5s .2s';
  logo.style.stroke = ink;
  logo.querySelectorAll('.lf').forEach((dot) => {
    dot.style.transition = 'fill .5s .2s';
    dot.style.fill = ink;
  });
  try {
    sessionStorage.setItem('bp-intro', '1');
  } catch {
    /* private mode */
  }
  await wait(860);
  finish();
}

let running = null;
export const endIntro = () => {
  running = running || run();
  return running;
};
