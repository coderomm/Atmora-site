// The hero's leaves and petals: they fall, rest on the window's top edge, scatter from the
// pointer and tumble off when the window is shaken. A small taste of the app.
(() => {
  const hero = document.getElementById("hero"), win = document.getElementById("window");
  const canvas = document.getElementById("sky"), c = canvas.getContext("2d");
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const colours = [["#F2884B", "#F9AE73"], ["#E9C46A", "#F3D997"], ["#D9653B", "#F2884B"], ["#F3B6C6", "#FBDCE4"]];
  let W = 0, H = 0, edge = { x0: 0, x1: 0, y: 0 }, shakeUntil = 0, visible = true;
  const bits = [], pointer = { x: -999, y: -999, vx: 0, vy: 0 };
  const rand = (a, b) => a + Math.random() * (b - a);

  function measure() {
    const h = hero.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
    W = h.width; H = h.height;
    canvas.width = W * dpr; canvas.height = H * dpr; c.setTransform(dpr, 0, 0, dpr, 0, 0);
    const w = win.getBoundingClientRect();
    edge = { x0: w.left - h.left + 14, x1: w.right - h.left - 14, y: w.top - h.top };
  }
  function make(y) {
    return { x: rand(-40, W + 40), y, vx: 0, vy: rand(26, 58), size: rand(9, 17), turn: rand(0, 6.3), spin: rand(-1.6, 1.6),
             sway: rand(0, 6.3), colour: colours[Math.floor(rand(0, colours.length))], rest: false, free: 0 };
  }
  function draw(b) {
    c.save(); c.translate(b.x, b.y); c.rotate(b.turn);
    const s = b.size;
    c.beginPath(); c.moveTo(-s, 0); c.bezierCurveTo(-s * .5, s * .9, s * .5, s * .8, s, 0); c.bezierCurveTo(s * .5, -s * .8, -s * .5, -s * .9, -s, 0);
    c.fillStyle = b.colour[0]; c.fill();
    c.beginPath(); c.moveTo(-s, 0); c.bezierCurveTo(-s * .5, -s * .9, s * .5, -s * .8, s, 0); c.closePath(); c.fillStyle = b.colour[1]; c.fill();
    c.restore();
  }
  function step(dt, now) {
    for (const b of bits) {
      const dx = b.x - pointer.x, dy = b.y - pointer.y, near = dx * dx + dy * dy < 3600;
      if (near && Math.hypot(pointer.vx, pointer.vy) > 60) {
        b.rest = false; b.free = .5; b.vx += pointer.vx * .12; b.vy = Math.min(b.vy, -rand(40, 130)); b.spin = rand(-6, 6);
      }
      if (b.rest) {
        if (now < shakeUntil) { b.rest = false; b.free = 1.6; b.vx = rand(-170, 170); b.vy = -rand(50, 190); b.spin = rand(-8, 8); }
        continue;
      }
      b.free = Math.max(0, b.free - dt); b.sway += dt * 1.7;
      b.vx += (Math.sin(b.sway) * 26 - b.vx) * dt * 1.3; b.vy += ((b.size * 3.6) - b.vy) * dt * 1.5;
      const before = b.y; b.x += b.vx * dt; b.y += b.vy * dt; b.turn += b.spin * dt; b.spin *= 1 - dt * .4;
      const line = edge.y - b.size * .35;
      if (!b.free && b.vy > 0 && before <= line && b.y >= line && b.x > edge.x0 && b.x < edge.x1) { b.y = line; b.rest = true; b.turn = rand(-.4, .4); }
      if (b.y > H + 30 || b.x < -90 || b.x > W + 90) Object.assign(b, make(-20));
    }
    // Never let the whole crowd settle: a resting leaf slips off now and then.
    const resting = bits.filter(b => b.rest);
    if (resting.length > bits.length * .45) { const b = resting[Math.floor(rand(0, resting.length))]; b.rest = false; b.free = 1.6; b.vx = rand(-60, 60); }
    pointer.vx *= .85; pointer.vy *= .85;
  }
  function paint() { c.clearRect(0, 0, W, H); bits.forEach(draw); }

  measure();
  const count = Math.round(Math.min(64, Math.max(26, W / 20)));
  for (let i = 0; i < count; i++) bits.push(make(rand(-H * .3, H)));
  for (let i = 0; i < count * .28; i++) Object.assign(bits[i], { x: rand(edge.x0 + 10, edge.x1 - 10), y: edge.y - bits[i].size * .35, rest: true, turn: rand(-.4, .4) });
  paint();
  addEventListener("resize", () => {
    const old = edge; measure();
    for (const b of bits) if (b.rest) { b.x += edge.x0 - old.x0; b.y += edge.y - old.y; if (b.x > edge.x1) b.rest = false; }
    paint();
  });
  document.fonts?.ready.then(() => dispatchEvent(new Event("resize")));

  hero.addEventListener("pointermove", e => {
    const h = hero.getBoundingClientRect(), x = e.clientX - h.left, y = e.clientY - h.top;
    if (pointer.x > -900) { pointer.vx = (x - pointer.x) * 30; pointer.vy = (y - pointer.y) * 30; }
    pointer.x = x; pointer.y = y;
  });
  hero.addEventListener("pointerleave", () => { pointer.x = -999; });
  document.getElementById("shake").addEventListener("click", () => {
    shakeUntil = performance.now() + 350;
    if (still) { for (const b of bits) if (b.rest) Object.assign(b, make(rand(0, edge.y - 60))); paint(); return; }
    win.animate([0, -14, 13, -10, 8, -4, 0].map(x => ({ transform: `translateX(${x}px)` })), { duration: 420, easing: "ease-out" });
  });
  if (still) return;
  new IntersectionObserver(es => { visible = es[0].isIntersecting; }).observe(hero);
  let last = performance.now();
  requestAnimationFrame(function frame(now) {
    const dt = Math.min(.04, (now - last) / 1000); last = now;
    if (visible) { step(dt, now); paint(); }
    requestAnimationFrame(frame);
  });
})();
