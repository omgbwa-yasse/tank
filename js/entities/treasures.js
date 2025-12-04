/**
 * treasures.js - Gestion des trésors à collecter
 * 
 * Ce fichier gère la génération et le placement des trésors sur la grille.
 * L'objectif du joueur est de collecter tous les trésors pour compléter
 * chaque niveau du jeu.
 */

import { GRID_SIZE } from '../config/constants.js';

let treasures = [];

export function generateTreasures(count, tankX, tankY) {
    treasures = [];
    
    while (treasures.length < count) {
        const x = Math.floor(Math.random() * GRID_SIZE);
        const y = Math.floor(Math.random() * GRID_SIZE);
        
        if (x === tankX && y === tankY) continue;
        
        const alreadyExists = treasures.some(t => t.x === x && t.y === y);
        if (alreadyExists) continue;
        
        treasures.push({ x, y });
    }
}

export function getTreasures() {
    return [...treasures];
}

export function hasTreasure(x, y) {
    return treasures.some(t => t.x === x && t.y === y);
}

export function removeTreasure(x, y) {
    const index = treasures.findIndex(t => t.x === x && t.y === y);
    if (index !== -1) {
        treasures.splice(index, 1);
        return true;
    }
    return false;
}
