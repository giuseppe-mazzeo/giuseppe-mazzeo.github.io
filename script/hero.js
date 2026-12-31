import { animarAbaLateral } from "./gsap/hero.js";

const hambuguer = document.querySelector('.hamburguer');
const abaLateral = document.querySelector('.aba-lateral');
const sombra = document.querySelector('#hero .sombra');
const itensLi = document.querySelectorAll('.aba-lateral li');
const botaoFechar = document.querySelector('#hero .fechar');


function fechar() {
    abaLateral.classList.remove('mostrar');
    sombra.classList.remove('mostrar');
}


hambuguer.addEventListener('click', () => {
    abaLateral.classList.add('mostrar');
    sombra.classList.add('mostrar');
    animarAbaLateral();
});

sombra.addEventListener('click', fechar);

botaoFechar.addEventListener('click', fechar);

itensLi.forEach((li) => {
    li.addEventListener('click', fechar);
})