import { animarHero } from './hero.js';
import { animarSobreMim } from './sobre-mim.js';

gsap.registerPlugin(ScrollTrigger, SplitText);


animarHero();
animarSobreMim();


window.addEventListener('load', () => ScrollTrigger.refresh());