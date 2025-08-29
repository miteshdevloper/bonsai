gsap.registerPlugin(ScrollTrigger);

// Animate hero image (shrink + move left)
gsap.to("#backdrop", {
  scrollTrigger: {
    trigger: ".hero",
    start: "top top",
    end: "bottom center",
    scrub: 1.2,
  },
  scale: 0.6,
  x: "-25vw",
  ease: "power3.out"
});

// Animate hero text (fade in + slide from right)
gsap.fromTo(
  ".hero-text",
  {
    opacity: 0,
    x: 80
  },
  {
    scrollTrigger: {
      trigger: ".hero",
      start: "top 70%",
      end: "bottom top",
      scrub: 1.2,
    },
    opacity: 1,
    x: 0,
    ease: "power3.out"
  }
);

// Fade in .none texts when scrolling into content section
gsap.utils.toArray(".none").forEach(el => {
  gsap.to(el, {
    opacity: 1,
    visibility: "visible",
    scrollTrigger: {
      trigger: el,
      start: "top 80%",
      toggleActions: "play none none reverse"
    },
    duration: 1,
    ease: "power1.out"
  });
});

// Navbar background and link color change immediately on scroll start
ScrollTrigger.create({
  start: "top top",
  end: 99999,
  onEnter: () => {
    gsap.to("nav", { backgroundColor: "#fff", color: "#333", duration: 0.4 });
    gsap.to("nav a", { color: "#333", duration: 0.4 });
  },
  onLeaveBack: () => {
    gsap.to("nav", { backgroundColor: "transparent", color: "#fff", duration: 0.4 });
    gsap.to("nav a", { color: "#fff", duration: 0.4 });
  }
});
