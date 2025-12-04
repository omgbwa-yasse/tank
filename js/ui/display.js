/**
 * display.js - Gestion de l'affichage de l'interface utilisateur
 * 
 * Ce fichier gère la mise à jour des éléments d'interface : score,
 * jauge de carburant, niveau actuel, timer, compteur de trésors
 * et messages de fin de partie.
 */

import { getFuel, getInitialFuel } from '../entities/tank.js';
import { getTreasures } from '../entities/treasures.js';
import { getCurrentLevel } from '../systems/levels.js';
import { renderGrid } from './renderer.js';

let scoreDisplay = null;
let fuelDisplay = null;
let levelDisplay = null;
let gameOverMessage = null;
let fuelBar = null;
let levelTimerDisplay = null;
let levelTimerContainer = null;
let stoneCountDisplay = null;

export function initializeDisplay() {
    scoreDisplay = document.getElementById('score-value');
    fuelDisplay = document.getElementById('fuel-value');
    levelDisplay = document.getElementById('level-value');
    gameOverMessage = document.getElementById('game-over');
    fuelBar = document.getElementById('fuel-bar');
    levelTimerDisplay = document.getElementById('level-timer-value');
    levelTimerContainer = document.querySelector('.level-timer');
    stoneCountDisplay = document.getElementById('stone-count-value');
    
    if (levelTimerContainer) {
        levelTimerContainer.classList.add('hidden');
    }
}

export function updateScore(score) {
    if (scoreDisplay) {
        scoreDisplay.textContent = score;
    }
}

export function updateFuel() {
    const currentFuel = getFuel();
    const maxFuel = getInitialFuel();
    const fuelPercent = (currentFuel / maxFuel) * 100;
    
    if (fuelDisplay) {
        fuelDisplay.textContent = `${currentFuel}/${maxFuel}`;
        
        if (fuelPercent <= 20) {
            fuelDisplay.className = 'fuel-critical';
        } else if (fuelPercent <= 50) {
            fuelDisplay.className = 'fuel-warning';
        } else {
            fuelDisplay.className = 'fuel-normal';
        }
    }
    
    if (fuelBar) {
        fuelBar.style.width = `${fuelPercent}%`;
        fuelBar.classList.remove('fuel-warning', 'fuel-critical');
        if (fuelPercent <= 20) {
            fuelBar.classList.add('fuel-critical');
        } else if (fuelPercent <= 50) {
            fuelBar.classList.add('fuel-warning');
        }
    }
}

export function updateLevel() {
    if (levelDisplay) {
        const level = getCurrentLevel();
        levelDisplay.textContent = level;
        levelDisplay.className = `level-${level}`;
    }
}

export function updateLevelTimer(seconds) {
    if (levelTimerDisplay) {
        levelTimerDisplay.textContent = `${seconds}s`;
        
        if (seconds <= 10 && seconds > 0) {
            levelTimerDisplay.classList.add('timer-urgent');
        } else {
            levelTimerDisplay.classList.remove('timer-urgent');
        }
    }
    
    if (levelTimerContainer) {
        if (seconds > 0) {
            levelTimerContainer.classList.remove('hidden');
        } else {
            levelTimerContainer.classList.add('hidden');
        }
    }
}

export function updateStoneCount() {
    if (stoneCountDisplay) {
        const treasures = getTreasures();
        const count = treasures.length;
        stoneCountDisplay.textContent = count;
        
        if (count === 0) {
            stoneCountDisplay.classList.add('stone-complete');
            stoneCountDisplay.classList.remove('stone-low');
        } else if (count <= 5) {
            stoneCountDisplay.classList.add('stone-low');
            stoneCountDisplay.classList.remove('stone-complete');
        } else {
            stoneCountDisplay.classList.remove('stone-low', 'stone-complete');
        }
    }
}

export function showGameOver(finalScore, isVictory = false) {
    currentFinalScore = finalScore;
    currentIsVictory = isVictory;
    
    if (gameOverMessage) {
        const finalScoreElement = document.getElementById('final-score');
        const gameOverTitle = document.getElementById('game-over-title');
        const gameOverSubtitle = document.getElementById('game-over-subtitle');
        
        if (finalScoreElement) {
            finalScoreElement.textContent = finalScore;
        }
        
        if (gameOverTitle) {
            gameOverTitle.textContent = isVictory ? '🏆 VICTOIRE! 🏆' : '💀 GAME OVER 💀';
        }
        
        if (gameOverSubtitle) {
            gameOverSubtitle.textContent = isVictory 
                ? 'Félicitations! Tous les trésors récupérés!' 
                : 'Plus d\'essence...';
        }
        
        if (isVictory) {
            gameOverMessage.classList.add('victory');
        } else {
            gameOverMessage.classList.remove('victory');
        }
        
        // Afficher le formulaire de sauvegarde
        showSaveForm();
        
        // Afficher les meilleurs scores
        updateScoreBoard();
        
        gameOverMessage.classList.remove('hidden');
    }
}

/**
 * Affiche le formulaire de sauvegarde du score
 */
function showSaveForm() {
    const saveFormContainer = document.getElementById('save-form-container');
    const saveMessage = document.getElementById('save-message');
    
    if (saveFormContainer) {
        saveFormContainer.classList.remove('hidden');
    }
    if (saveMessage) {
        saveMessage.textContent = '';
        saveMessage.className = 'save-message';
    }
}

/**
 * Met à jour le tableau des meilleurs scores
 */
export function updateScoreBoard() {
    const scoreBoardBody = document.getElementById('score-board-body');
    if (!scoreBoardBody) return;
    
    const topScores = getTopScores(10);
    
    if (topScores.length === 0) {
        scoreBoardBody.innerHTML = '<tr><td colspan="4" class="no-scores">Aucun score enregistré</td></tr>';
        return;
    }
    
    scoreBoardBody.innerHTML = topScores.map((save, index) => `
        <tr class="${index < 3 ? 'top-' + (index + 1) : ''}">
            <td class="rank">${index + 1}</td>
            <td class="player-name">${escapeHtml(save.name)} ${save.isVictory ? '🏆' : ''}</td>
            <td class="player-score">${save.score}</td>
            <td class="player-date">${save.dayName}<br><small>${formatDate(save.date)}</small></td>
        </tr>
    `).join('');
}

/**
 * Échappe les caractères HTML pour éviter les injections XSS
 */
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

/**
 * Gère la soumission du formulaire de sauvegarde
 */
export function handleSaveScore() {
    const playerNameInput = document.getElementById('player-name');
    const saveMessage = document.getElementById('save-message');
    const saveFormContainer = document.getElementById('save-form-container');
    
    if (!playerNameInput || !saveMessage) return;
    
    const playerName = playerNameInput.value.trim();
    
    if (!playerName) {
        saveMessage.textContent = '⚠️ Veuillez entrer votre nom';
        saveMessage.className = 'save-message error';
        return;
    }
    
    const result = saveScore(playerName, currentFinalScore, currentIsVictory);
    
    if (result.isNew) {
        saveMessage.textContent = `✅ Score enregistré pour ${playerName}!`;
        saveMessage.className = 'save-message success';
    } else if (result.isHigher) {
        saveMessage.textContent = `🎉 Nouveau record! Ancien: ${result.previousScore} → Nouveau: ${currentFinalScore}`;
        saveMessage.className = 'save-message success';
    } else {
        saveMessage.textContent = `ℹ️ Votre meilleur score reste ${result.previousScore}`;
        saveMessage.className = 'save-message info';
    }
    
    // Masquer le formulaire après sauvegarde
    if (saveFormContainer) {
        const form = saveFormContainer.querySelector('.save-form');
        if (form) {
            form.classList.add('hidden');
        }
    }
    
    // Mettre à jour le tableau des scores
    updateScoreBoard();
}

/**
 * Initialise les événements du formulaire de sauvegarde
 */
export function initializeSaveForm() {
    const saveButton = document.getElementById('btn-save-score');
    const playerNameInput = document.getElementById('player-name');
    const downloadButton = document.getElementById('btn-download-scores');
    
    if (saveButton) {
        saveButton.addEventListener('click', handleSaveScore);
    }
    
    if (playerNameInput) {
        playerNameInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                handleSaveScore();
            }
        });
    }
    
    if (downloadButton) {
        downloadButton.addEventListener('click', downloadSavesAsJSON);
    }
}

export function hideGameOver() {
    if (gameOverMessage) {
        gameOverMessage.classList.add('hidden');
    }
}

export function updateDisplay(score) {
    renderGrid();
    updateScore(score);
    updateFuel();
    updateLevel();
    updateStoneCount();
}
