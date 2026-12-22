// Particle network behind the page. Replaces the 13.5 MB background video.
(() => {
  const canvas = document.getElementById("network");
  const ctx = canvas && canvas.getContext("2d");
  if (!ctx) return;

  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const LINK = 150; // max distance between linked nodes, in px
  let width = 0;
  let height = 0;
  let nodes = [];
  let visible = true;
  let frame = 0;

  function resize() {
    const ratio = Math.min(devicePixelRatio || 1, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    const count = Math.min(70, Math.round((width * height) / 13000));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      r: 1 + Math.random() * 2,
    }));
    draw();
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const distance = Math.hypot(a.x - b.x, a.y - b.y);
        if (distance > LINK) continue;
        ctx.strokeStyle = `rgba(87, 79, 255, ${(1 - distance / LINK) * 0.4})`;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
      ctx.fillStyle = "rgba(130, 124, 255, 0.6)";
      ctx.beginPath();
      ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function tick() {
    for (const n of nodes) {
      n.x += n.vx;
      n.y += n.vy;
      if (n.x < 0 || n.x > width) n.vx *= -1;
      if (n.y < 0 || n.y > height) n.vy *= -1;
    }
    draw();
    frame = requestAnimationFrame(tick);
  }

  // Animate only while the canvas is on screen and motion is allowed
  function update() {
    cancelAnimationFrame(frame);
    if (visible && !reduced.matches) frame = requestAnimationFrame(tick);
  }

  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  }).observe(canvas);
  reduced.addEventListener("change", update);
})();

// Page interactions
(() => {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Typed roles in the hero
  const typed = document.getElementById("typed");
  const roles = ["WordPress plugin developer", "Web developer", "Apps developer", "SEO"];
  if (!reduced) {
    typed.classList.add("typing");
    let role = 0;
    let length = roles[0].length;
    let step = -1;
    const type = () => {
      length += step;
      typed.textContent = roles[role].slice(0, length);
      let delay = step > 0 ? 80 : 35;
      if (length === 0) {
        role = (role + 1) % roles.length;
        step = 1;
      } else if (length === roles[role].length) {
        step = -1;
        delay = 2000;
      }
      setTimeout(type, delay);
    };
    setTimeout(type, 2000);
  }

  // Light that follows the pointer inside each tile
  for (const tile of document.querySelectorAll(".tile")) {
    tile.addEventListener("pointermove", (event) => {
      const box = tile.getBoundingClientRect();
      tile.style.setProperty("--x", `${event.clientX - box.left}px`);
      tile.style.setProperty("--y", `${event.clientY - box.top}px`);
    });
  }

  // Skill bars: fill and count up when they come into view
  const bars = document.querySelector(".bars");
  const skills = [...bars.children].map((item) => {
    const label = document.createElement("span");
    const value = Number(item.style.getPropertyValue("--v"));
    label.textContent = `${value}%`;
    item.append(label);
    return { label, value };
  });
  if (!reduced) {
    bars.classList.add("wait");
    const watcher = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      watcher.disconnect();
      bars.classList.remove("wait");
      const start = performance.now();
      const count = () => {
        const progress = Math.min(1, (performance.now() - start) / 1400);
        const eased = 1 - (1 - progress) ** 3;
        for (const { label, value } of skills) label.textContent = `${Math.round(value * eased)}%`;
        if (progress < 1) setTimeout(count, 30);
      };
      count();
    }, { threshold: 0.25 });
    watcher.observe(bars);
  }

  // Current section in the side menu, and progress of the path line
  const links = [...document.querySelectorAll(".dock a")];
  const targets = links.map((link) => document.querySelector(link.hash));
  const path = document.querySelector(".path");
  const onScroll = () => {
    const middle = innerHeight / 2;
    let current = 0;
    targets.forEach((target, i) => {
      if (target.getBoundingClientRect().top <= middle) current = i;
    });
    if (scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight - 4) current = links.length - 1;
    links.forEach((link, i) => {
      if (i === current) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
    if (!reduced) {
      const box = path.getBoundingClientRect();
      const fill = Math.min(1, Math.max(0, (innerHeight * 0.7 - box.top) / box.height));
      path.style.setProperty("--fill", fill);
    }
  };
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);
  onScroll();
})();
