export function animarTecnologias() {
    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: '#tecnologias',
            start: 'top 30%',
            // markers: true,
        }
    });

    tl.from('#tecnologias .card', {
        opacity: 0,
        y: 20,
        stagger: .07,
        clearProps: 'all'
    });
}