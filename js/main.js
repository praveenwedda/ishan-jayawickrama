/* ============================================================
   Ishan Jayawickrama's Tourism Business — interactions
   Vanilla JS, no dependencies. Respects reduced-motion.
   ============================================================ */
(() => {
  "use strict";
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = window.matchMedia("(hover: hover) and (min-width: 901px)").matches;

  /* ---------- Preloader ---------- */
  window.addEventListener("load", () => {
    const pre = $("[data-preloader]");
    if (pre) setTimeout(() => pre.classList.add("is-done"), reduce ? 200 : 1600);
  });

  /* ---------- Current year ---------- */
  const yr = $("[data-year]");
  if (yr) yr.textContent = new Date().getFullYear();

  /* ---------- Custom cursor ---------- */
  if (fine) {
    const cur = $("[data-cursor]"), dot = $("[data-cursor-dot]");
    let cx = innerWidth / 2, cy = innerHeight / 2, dx = cx, dy = cy;
    addEventListener("mousemove", (e) => {
      dx = e.clientX; dy = e.clientY;
      dot.style.transform = `translate(${dx}px, ${dy}px) translate(-50%,-50%)`;
    });
    const loop = () => {
      cx += (dx - cx) * 0.18; cy += (dy - cy) * 0.18;
      cur.style.transform = `translate(${cx}px, ${cy}px) translate(-50%,-50%)`;
      requestAnimationFrame(loop);
    };
    loop();
    document.addEventListener("mouseover", (e) => {
      if (e.target.closest("[data-hover]")) cur.classList.add("is-hover");
    });
    document.addEventListener("mouseout", (e) => {
      if (e.target.closest("[data-hover]")) cur.classList.remove("is-hover");
    });
  }

  /* ---------- Navbar scroll state ---------- */
  const nav = $("[data-nav]");
  const onScroll = () => nav.classList.toggle("is-scrolled", scrollY > 40);
  onScroll();
  addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Mobile menu ---------- */
  const burger = $("[data-burger]"), links = $("[data-nav-links]");
  burger?.addEventListener("click", () => {
    links.classList.toggle("is-open");
    burger.classList.toggle("is-open");
  });
  $$("[data-nav-links] a").forEach((a) =>
    a.addEventListener("click", () => links.classList.remove("is-open"))
  );

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver(
    (entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
    }),
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
  );
  $$(".reveal").forEach((el, i) => {
    el.style.transitionDelay = `${(i % 6) * 60}ms`;
    io.observe(el);
  });

  /* ---------- Hero headline split reveal ---------- */
  if (!reduce) {
    $$("[data-split]").forEach((el, i) => {
      el.style.transform = "translateY(110%)";
      el.style.transition = "transform 1s cubic-bezier(.22,1,.36,1)";
      el.style.transitionDelay = `${300 + i * 120}ms`;
    });
    addEventListener("load", () =>
      setTimeout(() => $$("[data-split]").forEach((el) => (el.style.transform = "none")),
        reduce ? 0 : 1600)
    );
  }

  /* ---------- Count-up stats ---------- */
  const countIO = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target, target = +el.dataset.count, dur = 1600;
      let start = null;
      const step = (t) => {
        if (!start) start = t;
        const p = Math.min((t - start) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.floor(eased * target).toLocaleString();
        if (p < 1) requestAnimationFrame(step);
        else el.textContent = target.toLocaleString();
      };
      requestAnimationFrame(step);
      countIO.unobserve(el);
    });
  }, { threshold: 0.6 });
  $$("[data-count]").forEach((el) => countIO.observe(el));

  /* ---------- Parallax (hero layers) ---------- */
  const parallax = $$("[data-parallax]");
  if (!reduce && parallax.length) {
    let ticking = false;
    const update = () => {
      const y = scrollY;
      parallax.forEach((el) => {
        const s = parseFloat(el.dataset.parallax);
        el.style.transform = `translate3d(0, ${y * s}px, 0)`;
      });
      ticking = false;
    };
    addEventListener("scroll", () => {
      if (!ticking) { requestAnimationFrame(update); ticking = true; }
    }, { passive: true });
  }

  /* ---------- Floating particles in hero ---------- */
  const pWrap = $("[data-particles]");
  if (pWrap && !reduce) {
    for (let i = 0; i < 24; i++) {
      const s = document.createElement("span");
      const size = 3 + Math.random() * 6;
      s.style.left = Math.random() * 100 + "%";
      s.style.width = s.style.height = size + "px";
      s.style.opacity = 0.2 + Math.random() * 0.6;
      s.style.animationDuration = 10 + Math.random() * 16 + "s";
      s.style.animationDelay = -Math.random() * 20 + "s";
      pWrap.appendChild(s);
    }
  }

  /* ---------- Marquee (duplicate + drift) ---------- */
  const mq = $("[data-marquee]");
  if (mq) {
    mq.innerHTML += mq.innerHTML;
    let x = 0;
    const drift = () => {
      x -= 0.4;
      if (Math.abs(x) >= mq.scrollWidth / 2) x = 0;
      mq.style.transform = `translateX(${x}px)`;
      requestAnimationFrame(drift);
    };
    if (!reduce) drift();
  }

  /* ---------- Tilt on cards / features ---------- */
  if (fine && !reduce) {
    $$("[data-tilt]").forEach((el) => {
      el.addEventListener("mousemove", (e) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(800px) rotateX(${-py * 6}deg) rotateY(${px * 6}deg) translateY(-6px)`;
      });
      el.addEventListener("mouseleave", () => (el.style.transform = ""));
    });
  }

  /* ---------- Magnetic buttons ---------- */
  if (fine && !reduce) {
    $$("[data-magnetic]").forEach((el) => {
      el.addEventListener("mousemove", (e) => {
        const r = el.getBoundingClientRect();
        el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px, ${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
      });
      el.addEventListener("mouseleave", () => (el.style.transform = ""));
    });
  }

  /* ---------- Testimonials slider ---------- */
  const stage = $("[data-slider]");
  if (stage) {
    const track = $("[data-slider-track]", stage);
    const slides = $$(".voice", track);
    const dotsWrap = $("[data-slider-dots]", stage);
    let idx = 0, timer;
    slides.forEach((_, i) => {
      const b = document.createElement("button");
      b.setAttribute("data-hover", "");
      b.addEventListener("click", () => go(i));
      dotsWrap.appendChild(b);
    });
    const dots = $$("button", dotsWrap);
    const go = (i) => {
      idx = (i + slides.length) % slides.length;
      track.style.transform = `translateX(-${idx * 100}%)`;
      dots.forEach((d, di) => d.classList.toggle("is-active", di === idx));
      restart();
    };
    const restart = () => {
      clearInterval(timer);
      if (!reduce) timer = setInterval(() => go(idx + 1), 6000);
    };
    $("[data-slider-next]", stage).addEventListener("click", () => go(idx + 1));
    $("[data-slider-prev]", stage).addEventListener("click", () => go(idx - 1));
    go(0);
  }

  /* ---------- Contact form ---------- */
  const chips = $$("[data-chip]");
  chips.forEach((c) => c.addEventListener("click", () => c.classList.toggle("is-on")));

  const form = $("[data-form]");
  if (form) {
    const note = $("[data-form-note]");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      note.className = "form__note";
      if (!name || !emailOk) {
        note.textContent = "Please add your name and a valid email so we can reply.";
        note.classList.add("err");
        return;
      }
      const interests = chips.filter((c) => c.classList.contains("is-on")).map((c) => c.textContent).join(", ");
      note.textContent = `Thank you, ${name.split(" ")[0]}! Your enquiry is on its way — Ishan will reply within 24 hours.`;
      note.classList.add("ok");
      form.reset();
      chips.forEach((c) => c.classList.remove("is-on"));
      // Demo only: no backend. Wire up to email/CRM in production. Interests captured: interests
      void interests;
    });
  }
})();
