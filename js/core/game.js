/**
 * game.js - Logique principale du jeu
 * 
 * Ce fichier gère la boucle de jeu, les actions du joueur (déplacement, tir),
 * la collecte des trésors, combos et carburant, les collisions,
 * le calcul du score et les conditions de fin de partie.
 */

import { 
    TREASURE_COUNT, 
    POINTS_TREASURE, 
    POINTS_MOVE, 
    POINTS_SHOOT,
    TILE_TYPE,
    DIRECTION_VECTORS
} from '../config/constants.js';

import { initializeGrid, getGrid, setTile, isValidPosition, isBlock, damageBlock } from '../entities/maze.js';
import { generateTreasures, getTreasures, hasTreasure, removeTreasure } from '../entities/treasures.js';
import { initializeTank, getPosition, getDirection, getForwardPosition, moveForward, turnLeft, turnRight, hasFuel, consumeFuel, refillFuel, setPosition } from '../entities/tank.js';
import { generateCombos, getCombos, getComboAt, removeCombo, COMBO_TYPE } from '../entities/combos.js';
import { generateFuelCans, getFuelCans, getFuelCanAt, removeFuelCan } from '../entities/fuel.js';
import { generatePortals, getPortalAt, teleportToRandomPortal } from '../entities/portals.js';
import { initializeLevelSystem, resetLevelSystem, upgradeLevel, getShootDistance, getShootDamage, shouldConsumeFuel, getCurrentLevel } from '../systems/levels.js';
import { initializeAudio, playShootSound, playBlockDestroySound, playBlockHitSound, playMoveSound, playTurnSound, playTreasureSound, playComboSound, playFuelSound, playTeleportSound, playUpgradeSound, playExplosionSound, playGameOverSound, playBlockedSound } from '../systems/sound.js';
import { initializeRenderer, showShootEffect } from '../ui/renderer.js';
import { initializeDisplay, updateDisplay, showGameOver, hideGameOver, updateLevelTimer } from '../ui/display.js';

let score = 0;
let gameOver = false;

export function initializeGame() {
    score = 0;
    gameOver = false;
    
    initializeAudio();
    
    initializeLevelSystem(
        () => {
            if (!gameOver) {
                updateDisplay(score);
            }
        },
        (secondsRemaining) => {
            if (!gameOver) {
                updateLevelTimer(secondsRemaining);
            }
        }
    );
    
    initializeGrid();
    initializeTank();
    
    const tankPos = getPosition();
    setTile(tankPos.x, tankPos.y, TILE_TYPE.EMPTY);
    
    generateTreasures(TREASURE_COUNT, tankPos.x, tankPos.y);
    generateCombos(tankPos.x, tankPos.y, getTreasures(), getGrid());
    generateFuelCans(tankPos.x, tankPos.y, getTreasures(), getCombos(), getGrid());
    generatePortals(tankPos.x, tankPos.y, getTreasures(), getCombos(), getFuelCans(), getGrid());
    
    initializeRenderer();
    initializeDisplay();
    hideGameOver();
    updateDisplay(score);
}

export function isGameOver() {
    return gameOver;
}

function endGame() {
    gameOver = true;
    playGameOverSound();
    showGameOver(score, false);
}

function endGameVictory() {
    gameOver = true;
    playTreasureSound();
    showGameOver(score, true);
}

function checkGameOver() {
    const treasures = getTreasures();
    if (treasures.length === 0) {
        endGameVictory();
        return;
    }
    
    if (!hasFuel()) {
        endGame();
    }
}

function activateCombo(combo) {
    playComboSound();
    
    if (combo.type === COMBO_TYPE.DISTANCE) {
        activateDistanceCombo();
    } else if (combo.type === COMBO_TYPE.EXPLOSION) {
        activateExplosionCombo();
    } else if (combo.type === COMBO_TYPE.UPGRADE) {
        activateUpgradeCombo();
    } else if (combo.type === COMBO_TYPE.MISSILE) {
        activateMissileCombo();
    }
}

function activateUpgradeCombo() {
    playUpgradeSound();
    upgradeLevel();
}

function activateDistanceCombo() {
    const tankPos = getPosition();
    const direction = getDirection();
    const vector = DIRECTION_VECTORS[direction];
    
    let x = tankPos.x + vector.x;
    let y = tankPos.y + vector.y;
    
    while (isValidPosition(x, y)) {
        showShootEffect(x, y);
        if (isBlock(x, y)) {
            damageBlock(x, y);
        }
        x += vector.x;
        y += vector.y;
    }
}

function activateExplosionCombo() {
    playExplosionSound();
    
    const tankPos = getPosition();
    const directions = [
        { x: -1, y: -1 }, { x: 0, y: -1 }, { x: 1, y: -1 },
        { x: -1, y: 0 },                   { x: 1, y: 0 },
        { x: -1, y: 1 },  { x: 0, y: 1 },  { x: 1, y: 1 }
    ];
    
    for (const dir of directions) {
        const x = tankPos.x + dir.x;
        const y = tankPos.y + dir.y;
        
        if (isValidPosition(x, y)) {
            showShootEffect(x, y);
            if (isBlock(x, y)) {
                damageBlock(x, y);
            }
        }
    }
}

function activateMissileCombo() {
    playExplosionSound();
    
    const treasures = getTreasures();
    const targetBlocks = [];
    
    for (const treasure of treasures) {
        if (isBlock(treasure.x, treasure.y)) {
            targetBlocks.push({ x: treasure.x, y: treasure.y });
        }
    }
    
    for (const target of targetBlocks) {
        for (let d = 0; d < 3; d++) {
            if (isBlock(target.x, target.y)) {
                showShootEffect(target.x, target.y);
                damageBlock(target.x, target.y);
            }
        }
    }
}

export function tryMoveForward() {
    if (gameOver || !hasFuel()) {
        return false;
    }
    
    const newPos = getForwardPosition();
    
    if (!isValidPosition(newPos.x, newPos.y)) {
        playBlockedSound();
        return false;
    }
    
    if (isBlock(newPos.x, newPos.y)) {
        playBlockedSound();
        return false;
    }
    
    moveForward();
    playMoveSound();
    
    if (shouldConsumeFuel()) {
        consumeFuel(1);
    }
    
    if (hasTreasure(newPos.x, newPos.y)) {
        removeTreasure(newPos.x, newPos.y);
        score += POINTS_TREASURE;
        playTreasureSound();
    } else {
        score += POINTS_MOVE;
    }
    
    const combo = getComboAt(newPos.x, newPos.y);
    if (combo) {
        activateCombo(combo);
        removeCombo(newPos.x, newPos.y);
    }
    
    const fuelCan = getFuelCanAt(newPos.x, newPos.y);
    if (fuelCan) {
        refillFuel();
        removeFuelCan(newPos.x, newPos.y);
        playFuelSound();
    }
    
    const portal = getPortalAt(newPos.x, newPos.y);
    if (portal) {
        const destination = teleportToRandomPortal(newPos.x, newPos.y);
        if (destination) {
            setPosition(destination.x, destination.y);
            playTeleportSound();
        }
    }
    
    updateDisplay(score);
    checkGameOver();
    
    return true;
}

export function tryTurnLeft() {
    if (gameOver) return;
    
    turnLeft();
    playTurnSound();
    updateDisplay(score);
}

export function tryTurnRight() {
    if (gameOver) return;
    
    turnRight();
    playTurnSound();
    updateDisplay(score);
}

export function tryShoot() {
    if (gameOver || !hasFuel()) {
        return false;
    }
    
    playShootSound();
    
    const tankPos = getPosition();
    const direction = getDirection();
    const vector = DIRECTION_VECTORS[direction];
    const shootDistance = getShootDistance();
    const shootDamage = getShootDamage();
    
    let hitSomething = false;
    let blockDestroyed = false;
    
    for (let i = 1; i <= shootDistance; i++) {
        const targetX = tankPos.x + (vector.x * i);
        const targetY = tankPos.y + (vector.y * i);
        
        if (!isValidPosition(targetX, targetY)) {
            break;
        }
        
        showShootEffect(targetX, targetY);
        
        if (isBlock(targetX, targetY)) {
            for (let d = 0; d < shootDamage; d++) {
                if (isBlock(targetX, targetY)) {
                    const wasBlock = isBlock(targetX, targetY);
                    damageBlock(targetX, targetY);
                    if (wasBlock && !isBlock(targetX, targetY)) {
                        blockDestroyed = true;
                    }
                }
            }
            hitSomething = true;
            break;
        }
    }
    
    if (blockDestroyed) {
        playBlockDestroySound();
    } else if (hitSomething) {
        playBlockHitSound();
    }
    
    if (shouldConsumeFuel()) {
        consumeFuel(1);
    }
    
    if (hitSomething) {
        score += POINTS_SHOOT;
    }
    
    updateDisplay(score);
    checkGameOver();
    
    return hitSomething;
}

export function restartGame() {
    initializeGame();
}

export function getScore() {
    return score;
}
