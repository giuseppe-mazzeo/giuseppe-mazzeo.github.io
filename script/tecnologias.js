const botoesNivel = document.querySelectorAll('.botoes button');
const cardsTecnologias = document.querySelectorAll('.todas-tecnologias .card');


function percorreCards(nivel = '') {
    if (nivel==='') {
        cardsTecnologias.forEach((card) => {
            card.classList.remove('ofuscaCard')
        });
        return;
    }


    cardsTecnologias.forEach((card) => {
        if (!card.classList.contains(nivel)) {
            card.classList.add('ofuscaCard')
        } else {
            card.classList.remove('ofuscaCard')
        }
    });
}



botoesNivel[0].addEventListener('click', () => {
    percorreCards()
});
botoesNivel[1].addEventListener('click', () => {
    percorreCards('a')
});
botoesNivel[2].addEventListener('click', () => {
    percorreCards('i')
});
botoesNivel[3].addEventListener('click', () => {
    percorreCards('b')
});