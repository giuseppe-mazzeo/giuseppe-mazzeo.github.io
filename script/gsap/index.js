import { animarHero } from './hero.js';
import { animarSobreMim } from './sobre-mim.js';
import { animarTecnologias } from './tecnologias.js';
import { animarProjetos } from './projetos.js';
import { animarCertificados } from './certificados.js';

gsap.registerPlugin(ScrollTrigger, SplitText);


animarHero();
animarSobreMim();
animarTecnologias();
animarProjetos();

animarCertificados();


window.addEventListener('load', () => ScrollTrigger.refresh());