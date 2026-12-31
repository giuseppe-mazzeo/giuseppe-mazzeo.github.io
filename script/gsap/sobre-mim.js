export function animarSobreMim() {
    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: '#sobre-mim',
            start: 'top 60%',
            // markers: true,
        }
    });

    tl.from('#sobre-mim h2', {
        opacity: 0,
        y: 20,
    })

    tl.from('#sobre-mim p', {
        opacity: 0,
        y: 20,
        stagger: .25
    }, '-=.2')
}