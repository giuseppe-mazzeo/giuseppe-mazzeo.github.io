gsap.registerPlugin(ScrollTrigger);

// ScrollTrigger do projeto

const tl = gsap.timeline({
    scrollTrigger: {
        trigger: '#projetos',
        start: 'top top',
        end: '+=5000',
        scrub: 1,
        pin: true,
    }
});


tl.to('.projetos-cards', {
    y: -100
})