import { initNavigation } from "./navigation.js";
import { initCardInteractions } from "./card-interactions.js";
import { initHeroScene } from "./hero-scene.js";

const year = document.querySelector("#year");
if (year) year.textContent = String(new Date().getFullYear());

initNavigation();
initCardInteractions();
initHeroScene();