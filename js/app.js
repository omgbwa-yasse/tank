/**
 * app.js - Point d'entrée principal de l'application
 * 
 * Ce fichier initialise le jeu lorsque le DOM est chargé.
 * Il configure le jeu et met en place les contrôles utilisateur.
 */

import { initializeGame } from './core/game.js';
import { setupControls } from './input/controls.js';

function init() {
    initializeGame();
    setupControls();
}

document.addEventListener('DOMContentLoaded', init);
