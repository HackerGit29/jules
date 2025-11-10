gsap.registerPlugin(ScrollTrigger);

// Hero Section Animation
gsap.from(".hero-text", {
    duration: 1,
    y: 50,
    opacity: 0,
    stagger: 0.3,
    ease: "power3.out"
});

gsap.to(".hero-image", {
    y: -50,
    ease: "none",
    scrollTrigger: {
        trigger: ".hero-image",
        start: "top bottom",
        end: "bottom top",
        scrub: true
    }
});

// Animate sections on scroll
const sections = document.querySelectorAll(".animate-on-scroll");
sections.forEach(section => {
    gsap.from(section, {
        scrollTrigger: {
            trigger: section,
            start: "top 80%",
            toggleActions: "play none none none"
        },
        duration: 1,
        opacity: 0,
        y: 50,
        ease: "power3.out"
    });
});
