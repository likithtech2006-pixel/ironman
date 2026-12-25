// The flight menu lives inside the simulator frame. Mount in the trigger's document.
function mountMeet(trigger, accent) {
  const doc = trigger.ownerDocument;
  const css = doc.createElement('style');
  css.textContent = `
    #meet-card{box-sizing:border-box;position:fixed;inset:0;margin:auto;width:min(382px,92vw);max-height:90dvh;overflow:auto;padding:26px;border:1px solid #ffffff35;border-radius:22px;background:radial-gradient(ellipse at 0 0,color-mix(in srgb,var(--glow) 15%,transparent),transparent 65%),#0b1420;color:#f7faff;box-shadow:0 28px 100px #0009;font:normal 16px/1.4 system-ui,sans-serif;text-align:left;letter-spacing:normal;text-transform:none;pointer-events:auto;touch-action:pan-y;user-select:text}
    #meet-card::backdrop{background:#020912c4;backdrop-filter:blur(6px)}
    #meet-card button{float:right;padding:0;width:36px;height:36px;color:white;border:1px solid #ffffff38;background:#ffffff0a;border-radius:50%;font:24px/1 system-ui;cursor:pointer}
    #meet-card small{display:block;color:var(--glow);font:700 11px/2 system-ui;letter-spacing:.16em;text-transform:uppercase}
    #meet-card h2{font:750 32px/1.15 system-ui;letter-spacing:-.04em;text-transform:none;color:white;margin:6px 0 22px}
    #meet-card a{display:flex;align-items:center;justify-content:space-between;padding:13px 0;border-top:1px solid #ffffff24;color:#edf6ff;font:600 15px/1.3 system-ui;text-decoration:none}
    #meet-card a:last-child{padding-bottom:2px}
    #meet-card a:after{content:"↗";color:var(--glow)}
    #meet-card :is(button,a):is(:hover,:focus-visible){color:var(--glow);border-color:var(--glow)}
  `;
  const card = doc.createElement('dialog');
  card.id = 'meet-card';
  card.style.setProperty('--glow', accent);
  card.setAttribute('aria-labelledby','meet-name');
  card.innerHTML = `
    <button type="button" aria-label="Close" autofocus>×</button>
    <small>Meet me</small><h2 id="meet-name">PV Sai Likith</h2>
    <a href="https://pvsl-3d-portfolio.vercel.app/">My portfolio</a>
    <a href="https://pvsl-3d-portfolio.vercel.app/#game">My games · Folio Circuit</a>
    <a href="https://spiderverse-play.vercel.app/">Spiderverse · Iron Spider</a>
    <a href="https://ironman-play.vercel.app/">Iron Man · AEGIS</a>
    <a href="https://github.com/likithtech2006-pixel">GitHub</a>
  `;
  for (const link of card.querySelectorAll('a')) {
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  }
  doc.head.append(css);
  doc.body.append(card);
  trigger.setAttribute('aria-haspopup','dialog');
  trigger.addEventListener('click', () => card.showModal());
  card.querySelector('button').onclick = () => card.close();
  card.onclick = event => {
    event.stopPropagation();
    if (event.target === card && !card.matches(':hover')) card.close();
  };
  for (const type of ['keydown','keyup','pointerdown','pointerup']) {
    card.addEventListener(type, event => event.stopPropagation());
  }
}
