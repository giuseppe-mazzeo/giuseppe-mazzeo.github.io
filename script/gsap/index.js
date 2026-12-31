import { animarHero } from './hero.js';
import { animarSobreMim } from './sobre-mim.js';
import { animarTecnologias } from './tecnologias.js';
import { animarProjetos } from './projetos.js';

gsap.registerPlugin(ScrollTrigger, SplitText);


animarHero();
animarSobreMim();
animarTecnologias();
animarProjetos();


window.addEventListener('load', () => ScrollTrigger.refresh());