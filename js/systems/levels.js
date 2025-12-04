/**
 * levels.js - Système de niveaux et améliorations du tank
 * 
 * Ce fichier gère le système de niveaux du tank avec différentes capacités
 * (distance de tir, dégâts, consommation de carburant) et le timer
 * de dégradation automatique du niveau.
 */

import { playDowngradeSound } from './sound.js';

let currentLevel = 1;
let levelTimer = null;
let countdownInterval = null;
let timeRemaining = 0;
let levelEndTime = 0;
let updateCallback = null;
let countdownCallback = null;

const LEVEL_DURATION = 60000;

export const LEVEL_CONFIG = {
    1: {
        distance: 1,
        damage: 1,
        fuelReduction: 0,
        image: 'assets/tank/tank_level_01.png'
    },
    2: {
        distance: 2,
        damage: 2,
        fuelReduction: 0.20,
        image: 'assets/tank/tank_level_02.png'
    },
    3: {
        distance: 3,
        damage: 3,
        fuelReduction: 0.45,
        image: 'assets/tank/tank_level_03.png'
    }
};

export function initializeLevelSystem(callback, timerCallback) {
    currentLevel = 1;
    timeRemaining = 0;
    levelEndTime = 0;
    updateCallback = callback;
    countdownCallback = timerCallback;
    clearLevelTimer();
    clearCountdownInterval();
}

export function getCurrentLevel() {
    return currentLevel;
}

export function getCurrentLevelConfig() {
    return LEVEL_CONFIG[currentLevel];
}

export function getTankImage() {
    return LEVEL_CONFIG[currentLevel].image;
}

export function getShootDistance() {
    return LEVEL_CONFIG[currentLevel].distance;
}

export function getShootDamage() {
    return LEVEL_CONFIG[currentLevel].damage;
}

export function getReducedFuelCost(baseCost) {
    if (baseCost <= 0) return 0;
    const reduction = LEVEL_CONFIG[currentLevel].fuelReduction;
    const reducedCost = baseCost * (1 - reduction);
    return Math.max(1, Math.round(reducedCost));
}

export function shouldConsumeFuel() {
    const reduction = LEVEL_CONFIG[currentLevel].fuelReduction;
    return Math.random() >= reduction;
}

export function upgradeLevel() {
    clearLevelTimer();
    clearCountdownInterval();
    
    if (currentLevel < 3) {
        currentLevel++;
    }
    
    startLevelTimer();
    
    if (updateCallback) {
        updateCallback();
    }
}

function startLevelTimer() {
    clearLevelTimer();
    clearCountdownInterval();
    
    levelEndTime = Date.now() + LEVEL_DURATION;
    timeRemaining = Math.ceil(LEVEL_DURATION / 1000);
    
    if (countdownCallback) {
        countdownCallback(timeRemaining);
    }
    
    countdownInterval = setInterval(() => {
        const remaining = Math.max(0, Math.ceil((levelEndTime - Date.now()) / 1000));
        timeRemaining = remaining;
        
        if (countdownCallback) {
            countdownCallback(remaining);
        }
        
        if (remaining <= 0) {
            clearCountdownInterval();
        }
    }, 1000);
    
    levelTimer = setTimeout(() => {
        degradeLevel();
    }, LEVEL_DURATION);
}

function degradeLevel() {
    clearCountdownInterval();
    
    if (currentLevel > 1) {
        currentLevel--;
        playDowngradeSound();
        
        if (currentLevel > 1) {
            startLevelTimer();
        } else {
            timeRemaining = 0;
            if (countdownCallback) {
                countdownCallback(0);
            }
        }
        
        if (updateCallback) {
            updateCallback();
        }
    }
}

function clearCountdownInterval() {
    if (countdownInterval) {
        clearInterval(countdownInterval);
        countdownInterval = null;
    }
}

function clearLevelTimer() {
    if (levelTimer) {
        clearTimeout(levelTimer);
        levelTimer = null;
    }
}

export function resetLevelSystem() {
    currentLevel = 1;
    clearLevelTimer();
    clearCountdownInterval();
}

export function getTimeRemaining() {
    if (currentLevel === 1) {
        return 0;
    }
    return timeRemaining;
}
