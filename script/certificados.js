const botaoMostrarCampoCertificados = document.querySelector('.certificados .superior .botao');
const campoCertificados = document.querySelector('.certificados .cardCertificado .inferior');
const seta = document.querySelector('.certificados .superior .botao .fi');

const botoesMostrarCertificado = document.querySelectorAll('.certificados .inferior .botaoMostrar');
const imagensCertificado = document.querySelectorAll('.certificados .inferior .imagemCertificado');
const botoesOcultarCertificado = document.querySelectorAll('.certificados .inferior .botaoOcultar');

const alturaInferiorCertificados = document.querySelectorAll('.certificados .inferior');



alturaInferiorCertificados.forEach(divAtual => {
    divAtual = `${divAtual.scrollHeight + 10}px`;
});




function toggleImagemCertificado(toggle, indice) {
    const ocultar = imagensCertificado.forEach(imagem => {
        imagem.classList.add('ocultarCertificado');
    });

    if (toggle) {
        ocultar;
        imagensCertificado[indice].classList.remove('ocultarCertificado');
    } else {
        ocultar;
    }
}



botaoMostrarCampoCertificados.addEventListener('click', () => {
    toggleImagemCertificado(false);
    campoCertificados.classList.toggle('inferiorOculto');
    seta.classList.toggle('mudarAnguloSeta');
});

botoesMostrarCertificado.forEach((botao, i) => {
    botao.addEventListener('click', () => {
        toggleImagemCertificado(true, i);
    });
});

botoesOcultarCertificado.forEach(botao => {
    botao.addEventListener('click', () => {
        toggleImagemCertificado(false);
    });
});