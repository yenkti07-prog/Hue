/* motion.js — tasteful reveal-on-scroll + parallax. Respects reduced-motion. */
(function () {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function initReveals() {
    const els = document.querySelectorAll("[data-reveal]");
    if (reduce) { els.forEach((e) => e.classList.add("is-in")); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          const d = en.target.getAttribute("data-delay");
          if (d) en.target.style.transitionDelay = d + "ms";
          en.target.classList.add("is-in");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.18, rootMargin: "0px 0px -8% 0px" });
    els.forEach((e) => io.observe(e));
  }

  function initParallax() {
    if (reduce) return;
    const els = [...document.querySelectorAll("[data-parallax]")];
    if (!els.length) return;
    let ticking = false;
    function frame() {
      const vh = window.innerHeight;
      els.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < -vh || r.top > vh * 2) return;
        const speed = parseFloat(el.getAttribute("data-parallax")) || 0.15;
        const center = r.top + r.height / 2 - vh / 2;
        el.style.transform = `translate3d(0, ${(-center * speed).toFixed(1)}px, 0)`;
      });
      ticking = false;
    }
    function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    frame();
  }

  // scroll progress bar (any [data-progress] element)
  function initProgress() {
    const bar = document.querySelector("[data-progress]");
    if (!bar) return;
    function upd() {
      const h = document.documentElement;
      const p = h.scrollTop / (h.scrollHeight - h.clientHeight || 1);
      bar.style.transform = `scaleX(${p})`;
    }
    window.addEventListener("scroll", upd, { passive: true });
    upd();
  }

  function start() { initReveals(); initParallax(); initProgress(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
  window.HOHMotion = { start };
})();
