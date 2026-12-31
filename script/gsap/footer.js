export function animarFooter() {
    const tl = gsap.timeline({
        defaults: { duration: 0.6, ease: 'power3.out' },
        scrollTrigger: {
            trigger: '#footer',
            start: 'top 50%',
            // markers: true,
        },
    });

    tl.from('#footer h2', { y: 30, opacity: 0 })
        .from('#footer .texto', { opacity: 0 }, '-=0.4')
        .fromTo('#footer .contatos > *',
            { clipPath: 'inset(0% 100% 0% 0%)' },
            {
                clipPath: 'inset(0% 0% 0% 0%)',
                duration: 0.8,
                stagger: 0.15,
                clearProps: 'clipPath',
            },
            '<');
}