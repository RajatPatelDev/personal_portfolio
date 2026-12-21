/**
 * Application entry point.
 * Imports feature modules and initializes each independent portfolio interaction.
 */
import { initNavigation } from "./navigation.js";
import { initCardInteractions } from "./card-interactions.js";
import { initHeroScene } from "./hero-scene.js?v=liquid-glass-20261221-2";
import { initScrollEffects } from "./scroll-effects.js";
import { initProjectScenes } from "./project-scenes.js";
import { initContactForm } from "./contact-form.js";
import { initCommandDeck } from "./command-deck.js";
import { initSkillsExplorer } from "./skills-explorer.js";
import { initHeroShowcase } from "./hero-showcase.js";

// Footer utility: keep the copyright year current without manual edits.
const year = document.querySelector("#year");
if (year) year.textContent = String(new Date().getFullYear());

// Feature startup: each initializer owns one focused part of the interface.
initNavigation();
initCardInteractions();
initScrollEffects();
initHeroScene();
initProjectScenes();
initContactForm();
initCommandDeck();
initSkillsExplorer();
initHeroShowcase();