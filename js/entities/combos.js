/**
 * combos.js - Gestion des bonus/combos du jeu
 * 
 * Ce fichier gère la génération, le placement et la récupération des différents
 * types de combos (distance, explosion, upgrade, missile) sur la grille de jeu.
 * Les combos peuvent être visibles ou cachés sous des blocs.
 */

import { GRID_SIZE, TILE_TYPE } from '../config/constants.js';

export const COMBO_TYPE = {
    DISTANCE: 'distance',
    EXPLOSION: 'explosion',
    UPGRADE: 'upgrade',
    MISSILE: 'missile'
};

let combos = [];

const COMBO_COUNT = {
    [COMBO_TYPE.DISTANCE]: { visible: 3, hidden: 0 },
    [COMBO_TYPE.EXPLOSION]: { visible: 3, hidden: 0 },
    [COMBO_TYPE.UPGRADE]: { visible: 2, hidden: 2 },
    [COMBO_TYPE.MISSILE]: { visible: 5, hidden: 0 }
};

function findValidComboPosition(tankX, tankY, treasures, requireEmpty, grid) {
    let attempts = 0;
    const maxAttempts = 100;
    
    while (attempts < maxAttempts) {
        const x = Math.floor(Math.random() * GRID_SIZE);
        const y = Math.floor(Math.random() * GRID_SIZE);
        
        if (x === tankX && y === tankY) {
            attempts++;
            continue;
        }
        
        const tile = grid ? grid[y][x] : TILE_TYPE.EMPTY;
        const isEmpty = tile === TILE_TYPE.EMPTY;
        
        if (requireEmpty && !isEmpty) {
            attempts++;
            continue;
        }
        
        if (!requireEmpty && isEmpty) {
            attempts++;
            continue;
        }
        
        if (treasures.some(t => t.x === x && t.y === y)) {
            attempts++;
            continue;
        }
        
        if (combos.some(c => c.x === x && c.y === y)) {
            attempts++;
            continue;
        }
        
        return { x, y };
    }
    
    return null;
}

export function generateCombos(tankX, tankY, treasures, grid) {
    combos = [];
    
    for (let i = 0; i < COMBO_COUNT[COMBO_TYPE.DISTANCE].visible; i++) {
        const pos = findValidComboPosition(tankX, tankY, treasures, true, grid);
        if (pos) {
            combos.push({ x: pos.x, y: pos.y, type: COMBO_TYPE.DISTANCE, hidden: false });
        }
    }
    
    for (let i = 0; i < COMBO_COUNT[COMBO_TYPE.EXPLOSION].visible; i++) {
        const pos = findValidComboPosition(tankX, tankY, treasures, true, grid);
        if (pos) {
            combos.push({ x: pos.x, y: pos.y, type: COMBO_TYPE.EXPLOSION, hidden: false });
        }
    }
    
    for (let i = 0; i < COMBO_COUNT[COMBO_TYPE.UPGRADE].visible; i++) {
        const pos = findValidComboPosition(tankX, tankY, treasures, true, grid);
        if (pos) {
            combos.push({ x: pos.x, y: pos.y, type: COMBO_TYPE.UPGRADE, hidden: false });
        }
    }
    
    for (let i = 0; i < COMBO_COUNT[COMBO_TYPE.UPGRADE].hidden; i++) {
        const pos = findValidComboPosition(tankX, tankY, treasures, false, grid);
        if (pos) {
            combos.push({ x: pos.x, y: pos.y, type: COMBO_TYPE.UPGRADE, hidden: true });
        }
    }
    
    for (let i = 0; i < COMBO_COUNT[COMBO_TYPE.MISSILE].visible; i++) {
        const pos = findValidComboPosition(tankX, tankY, treasures, true, grid);
        if (pos) {
            combos.push({ x: pos.x, y: pos.y, type: COMBO_TYPE.MISSILE, hidden: false });
        }
    }
}

export function getCombos() {
    return [...combos];
}

export function getComboAt(x, y) {
    return combos.find(c => c.x === x && c.y === y) || null;
}

export function removeCombo(x, y) {
    const index = combos.findIndex(c => c.x === x && c.y === y);
    if (index !== -1) {
        combos.splice(index, 1);
        return true;
    }
    return false;
}

export function resetCombos() {
    combos = [];
}
