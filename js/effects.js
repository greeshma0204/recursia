// Page effects: Vanta background, Lenis smooth scroll, GSAP text and scroll animations.
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin);
if (calm) gsap.globalTimeline.timeScale(100);

let lenis = null;

function startEffects() {
  if (!calm) {
    // 3D network background. If WebGL is unavailable, the CSS gradient stays.
    try {
      VANTA.NET({
        el: "#vanta",
        color: 0x8b5cf6,
        backgroundColor: 0x06070f,
        points: 11,
        maxDistance: 22,
        spacing: 18,
        mouseControls: true,
        touchControls: true,
      });
    } catch (error) {
      console.warn("Vanta could not start", error);
    }

    lenis = new Lenis();
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  document.querySelectorAll('a[href^="#"]').forEach((link) =>
    link.addEventListener("click", (event) => {
      if (!lenis) return;
      event.preventDefault();
      lenis.scrollTo(link.getAttribute("href"), { duration: 1.4 });
    }),
  );

  // Headline letters rise into place
  const title = new SplitText("#title", { type: "words,chars" });
  gsap
    .timeline()
    .from(".tag", { y: 20, autoAlpha: 0 })
    .from(
      title.chars,
      {
        yPercent: 120,
        rotate: 12,
        autoAlpha: 0,
        stagger: 0.035,
        duration: 0.9,
        ease: "back.out(2)",
      },
      "-=.2",
    )
    .from(".sub, .cta", { y: 30, autoAlpha: 0, stagger: 0.15 }, "-=.5");

  gsap.to(".hero", {
    yPercent: 30,
    autoAlpha: 0,
    ease: "none",
    scrollTrigger: {
      trigger: "#home",
      start: "top top",
      end: "bottom 20%",
      scrub: true,
    },
  });
  gsap.to("#progress", {
    scaleX: 1,
    ease: "none",
    scrollTrigger: { start: 0, end: "max", scrub: true },
  });

  gsap.utils
    .toArray(".reveal")
    .forEach((element) =>
      gsap.from(element, {
        y: 50,
        autoAlpha: 0,
        duration: 0.8,
        scrollTrigger: { trigger: element, start: "top 88%" },
      }),
    );
  gsap.from(".card", {
    y: 90,
    rotateX: -35,
    autoAlpha: 0,
    stagger: 0.18,
    duration: 1,
    ease: "power3.out",
    scrollTrigger: { trigger: ".cards", start: "top 82%" },
  });

  // Cards tilt towards the pointer
  if (calm) return;
  document.querySelectorAll(".card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect(),
        x = e.clientX - r.left,
        y = e.clientY - r.top;
      card.style.setProperty("--x", `${x}px`);
      card.style.setProperty("--y", `${y}px`);
      gsap.to(card, {
        rotateY: (x / r.width - 0.5) * 12,
        rotateX: (0.5 - y / r.height) * 12,
        transformPerspective: 700,
      });
    });
    card.addEventListener("pointerleave", () =>
      gsap.to(card, { rotateX: 0, rotateY: 0 }),
    );
  });

  // The main button is pulled towards the pointer
  const button = document.querySelector(".magnetic");
  button.addEventListener("pointermove", (e) => {
    const r = button.getBoundingClientRect();
    gsap.to(button, {
      x: (e.clientX - r.left - r.width / 2) * 0.3,
      y: (e.clientY - r.top - r.height / 2) * 0.5,
    });
  });
  button.addEventListener("pointerleave", () =>
    gsap.to(button, { x: 0, y: 0, ease: "elastic.out(1, .3)" }),
  );
}
