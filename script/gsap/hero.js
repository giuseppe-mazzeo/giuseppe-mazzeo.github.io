const split = SplitText.create('#hero h1', {
    type: 'chars',
    mask: 'chars'
});


export function animarHero() {
    const tl = gsap.timeline();

    tl.from(split.chars, {
        y: '100%',
        duration: .4,
        stagger: .05
    });

    tl.from('#hero img', {
        opacity: 0,
        x: 20
    });

    tl.from('#hero header li', {
        opacity: 0,
        x: -20,
        stagger: .2
    });

    tl.from('#hero .texto1 p', {
        opacity: 0,
        x: -20,
        duration: 1,
        stagger: .2
    }, '<');

    tl.from('#hero .redes-sociais a', {
        opacity: 0,
        x: -20,
        stagger: .2,
        clearProps: 'all'
    });

    tl.from('#hero .texto2 p', {
        opacity: 0,
        y: 20
    }, '<');

    tl.from('#hero .botoes a', {
        opacity: 0,
        y: 20,
        stagger: .2,
        clearProps: 'all'
    });
}


export function animarAbaLateral() {
    gsap.from('#hero .aba-lateral li', {
        opacity: 0,
        x: -20,
        stagger: .2
    });
}