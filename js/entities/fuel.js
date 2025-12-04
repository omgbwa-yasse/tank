/**
 * fuel.js - Gestion du carburant dans le jeu
 * 
 * Ce fichier gère la génération et le placement des bidons de carburant
 * sur la grille. Les bidons peuvent être visibles ou cachés sous des blocs.
 * Le joueur peut les collecter pour recharger le réservoir du tank.
 */

import { GRID_SIZE, TILE_TYPE } from '../config/constants.js';

let fuelCans = [];
const VISIBLE_FUEL_CANS = 3;
const HIDDEN_FUEL_CANS = 2;

function findValidFuelPosition(tankX, tankY, treasures, combos, grid, requireEmpty) {
    let attempts = 0;
    const maxAttempts = 100;
    
    while (attempts < maxAttempts) {
        const x = Math.floor(Math.random() * GRID_SIZE);
        const y = Math.floor(Math.random() * GRID_SIZE);
        
        if (x === tankX && y === tankY) {
            attempts++;
            continue;
        }
        
        const tileType = grid[y][x];
        if (requireEmpty && tileType !== TILE_TYPE.EMPTY) {
            attempts++;
            continue;
        }
        if (!requireEmpty && tileType === TILE_TYPE.EMPTY) {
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
        
        if (fuelCans.some(f => f.x === x && f.y === y)) {
            attempts++;
            continue;
        }
        
        return { x, y };
    }
    
    return null;
}

export function generateFuelCans(tankX, tankY, treasures, combos, grid) {
    fuelCans = [];
    
    for (let i = 0; i < VISIBLE_FUEL_CANS; i++) {
        const pos = findValidFuelPosition(tankX, tankY, treasures, combos, grid, true);
        if (pos) {
            fuelCans.push({ x: pos.x, y: pos.y, hidden: false });
        }
    }
    
    for (let i = 0; i < HIDDEN_FUEL_CANS; i++) {
        const pos = findValidFuelPosition(tankX, tankY, treasures, combos, grid, false);
        if (pos) {
            fuelCans.push({ x: pos.x, y: pos.y, hidden: true });
        }
    }
}

export function getFuelCans() {
    return [...fuelCans];
}

export function getFuelCanAt(x, y) {
    return fuelCans.find(f => f.x === x && f.y === y) || null;
}

export function removeFuelCan(x, y) {
    const index = fuelCans.findIndex(f => f.x === x && f.y === y);
    if (index !== -1) {
        fuelCans.splice(index, 1);
        return true;
    }
    return false;
}

export function resetFuelCans() {
    fuelCans = [];
}
