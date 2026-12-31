function criarTimeline(projeto) {
    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: `#projetos .${projeto}`,
            start: 'top 30%',
            // markers: true,
        }
    });

    tl.to(`#projetos .${projeto} .seta`, {
        opacity: 0,
    });

    tl.fromTo(`#projetos .${projeto} .grande`, {
        clipPath: 'inset(0 50% 0 50% round 16px)',
        filter: 'grayscale(1)',
    },
        {
            clipPath: 'inset(0% 0% 0% 0% round 16px)',
            filter: 'grayscale(0)',
            duration: 1.2,
            ease: 'power3.inOut',
            clearProps: 'clipPath',
        });

    tl.from(`#projetos .${projeto} h3`, {
        opacity: 0,
        x: -24
    }, '-=.5');

    tl.from(`#projetos .${projeto} .pequena`, {
        opacity: 0,
        x: 24
    }, '<');

    tl.from(`#projetos .${projeto} .textos p`, {
        opacity: 0,
        x: -20
    }, '-=.2');

    tl.from(`#projetos .${projeto} .botoes a`, {
        opacity: 0,
        y: 20,
        stagger: .2
    }, '-=.2');
}


export function animarProjetos() {
    criarTimeline('projeto1');
    criarTimeline('projeto2');
    criarTimeline('projeto3');
}