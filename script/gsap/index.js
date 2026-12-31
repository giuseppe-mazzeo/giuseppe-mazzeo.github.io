import { animarHero } from './hero.js';
import { animarSobreMim } from './sobre-mim.js';
import { animarTecnologias } from './tecnologias.js';

gsap.registerPlugin(ScrollTrigger, SplitText);


animarHero();
animarSobreMim();
animarTecnologias();


window.addEventListener('load', () => ScrollTrigger.refresh());