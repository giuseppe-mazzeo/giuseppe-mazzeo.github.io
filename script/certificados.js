const cardsCertificados = document.querySelectorAll('#certificados .card')
const janela = document.querySelector('#certificados .janela')
const sombra = document.querySelector('#certificados .sombra')



function abrirJanela(h3, h4, tags, img) {
    const tagsJanela = janela.querySelector('.tags');

    janela.querySelector('h3').textContent = h3;
    janela.querySelector('h4').textContent = h4;
    janela.querySelector('img').src = img;
    
    tagsJanela.innerHTML = '';
    tags.forEach((tag) => {
        tagsJanela.appendChild(tag.cloneNode(true));
    })
    
    janela.classList.add('aberta');
    sombra.classList.add('com-sombra');
}


function fechar() {
    janela.classList.remove('aberta');
    sombra.classList.remove('com-sombra');
}


cardsCertificados.forEach((card) => {
    const h3 = card.querySelector('h3').textContent;
    const h4 = card.querySelector('h4').textContent;
    const tags = card.querySelectorAll('.tag')
    const img = card.querySelector('button').dataset.img;

    card.querySelector('button').addEventListener('click', () => {
        abrirJanela(h3, h4, tags, img);
    });
});


janela.querySelector('.fechar').addEventListener('click', fechar);

sombra.addEventListener('click', fechar);