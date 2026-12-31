export function animarCertificados() {
    const seccaoCertificados = document.querySelector('#certificados');
    const container = seccaoCertificados.querySelector('.container');

    const distancia = () => container.offsetWidth - (seccaoCertificados.clientWidth - container.offsetLeft * 2);

    gsap.to(container, {
        x: () => -distancia(),
        scrollTrigger: {
            trigger: seccaoCertificados,
            start: 'top top',
            end: () => '+=' + distancia(),
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            // markers: true,
        },
    });
}