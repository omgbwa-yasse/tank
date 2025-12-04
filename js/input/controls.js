/**
 * controls.js - Gestion des contrôles utilisateur
 * 
 * Ce fichier configure les événements clavier et les boutons de l'interface
 * pour permettre au joueur de contrôler le tank : avancer, tourner,
 * tirer et redémarrer la partie.
 */

import { initializeGame, tryMoveForward, tryTurnLeft, tryTurnRight, tryShoot, restartGame, isGameOver } from '../core/game.js';

function setupButtonControls() {
    const btnForward = document.getElementById('btn-forward');
    if (btnForward) {
        btnForward.addEventListener('click', () => tryMoveForward());
    }
    
    const btnLeft = document.getElementById('btn-left');
    if (btnLeft) {
        btnLeft.addEventListener('click', () => tryTurnLeft());
    }
    
    const btnRight = document.getElementById('btn-right');
    if (btnRight) {
        btnRight.addEventListener('click', () => tryTurnRight());
    }
    
    const btnShoot = document.getElementById('btn-shoot');
    if (btnShoot) {
        btnShoot.addEventListener('click', () => tryShoot());
    }
    
    const btnRestart = document.getElementById('btn-restart');
    if (btnRestart) {
        btnRestart.addEventListener('click', () => restartGame());
    }
    
    const btnNewGame = document.getElementById('btn-new-game');
    if (btnNewGame) {
        btnNewGame.addEventListener('click', () => restartGame());
    }
}

function setupKeyboardControls() {
    document.addEventListener('keydown', (event) => {
        if (isGameOver() && event.key !== 'r' && event.key !== 'R') {
            return;
        }
        
        switch (event.key) {
            case 'ArrowUp':
            case 'w':
            case 'W':
            case 'z':
            case 'Z':
                event.preventDefault();
                tryMoveForward();
                break;
            
            case 'ArrowLeft':
            case 'a':
            case 'A':
            case 'q':
            case 'Q':
                event.preventDefault();
                tryTurnLeft();
                break;
            
            case 'ArrowRight':
            case 'd':
            case 'D':
                event.preventDefault();
                tryTurnRight();
                break;
            
            case ' ':
            case 'ArrowDown':
            case 's':
            case 'S':
                event.preventDefault();
                tryShoot();
                break;
            
            case 'r':
            case 'R':
                event.preventDefault();
                restartGame();
                break;
        }
    });
}

export function setupControls() {
    setupButtonControls();
    setupKeyboardControls();
}
