import { animarHero } from './hero.js';
import { animarSobreMim } from './sobre-mim.js';
import { animarTecnologias } from './tecnologias.js';
import { animarProjetos } from './projetos.js';
import { animarCertificados } from './certificados.js';
import { animarFooter } from './footer.js';

gsap.registerPlugin(ScrollTrigger, SplitText);


animarHero();
animarSobreMim();
animarTecnologias();
animarProjetos();
animarCertificados();
animarFooter();


window.addEventListener('load', () => ScrollTrigger.refresh());