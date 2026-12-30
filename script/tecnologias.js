const botoesNivel = document.querySelectorAll('.botoes button');
const cardsTecnologias = document.querySelectorAll('.todas-tecnologias .card');


function percorreCards(nivel = '') {
    if (nivel === '') {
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


function removerAtivos() {
    botoesNivel.forEach((botao) => {
        botao.classList.remove('ativo');
    })
}


botoesNivel[0].addEventListener('click', () => {
    removerAtivos();
    botoesNivel[0].classList.add('ativo');
    percorreCards();
});
botoesNivel[1].addEventListener('click', () => {
    removerAtivos();
    botoesNivel[1].classList.add('ativo');
    percorreCards('a');
});
botoesNivel[2].addEventListener('click', () => {
    removerAtivos();
    botoesNivel[2].classList.add('ativo');
    percorreCards('i');
});
botoesNivel[3].addEventListener('click', () => {
    removerAtivos();
    botoesNivel[3].classList.add('ativo');
    percorreCards('b');
});