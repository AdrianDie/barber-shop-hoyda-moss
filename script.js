// Year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// Respect reduced motion
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reduce && window.gsap) {
  document.body.classList.add("js-anim");
  gsap.registerPlugin(ScrollTrigger);

  // Hero reveals (staggered, no scroll trigger)
  gsap.to(".hero .reveal", {
    opacity: 1, y: 0, duration: 0.9, ease: "expo.out", stagger: 0.09,
    startAt: { y: 24 }
  });

  // Section reveals on scroll
  gsap.utils.toArray(".section .reveal, .strip .reveal").forEach((el) => {
    gsap.fromTo(el,
      { opacity: 0, y: 28 },
      {
        opacity: 1, y: 0, duration: 0.85, ease: "expo.out",
        scrollTrigger: { trigger: el, start: "top 88%" }
      }
    );
  });

  // Subtle parallax on decor
  gsap.to(".decor-ring", { yPercent: 18, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 } });
  gsap.to(".decor-dot", { yPercent: -22, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 } });
}
