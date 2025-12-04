/**
 * maze.js - Gestion de la grille/labyrinthe du jeu
 * 
 * Ce fichier gère la génération aléatoire de la grille de jeu,
 * la manipulation des tuiles (blocs solides, moyens, fragiles, vides)
 * et les dégâts infligés aux blocs lors des tirs.
 */

import { GRID_SIZE, TILE_TYPE } from '../config/constants.js';

let grid = [];

function generateRandomTile() {
    return Math.floor(Math.random() * 4);
}

export function initializeGrid() {
    grid = [];
    for (let y = 0; y < GRID_SIZE; y++) {
        const row = [];
        for (let x = 0; x < GRID_SIZE; x++) {
            row.push(generateRandomTile());
        }
        grid.push(row);
    }
}

/**
 * Récupère une tuile à partir de ses coordonnées dans la grille.
 */

export function getTile(x, y) {
    if (x < 0 || x >= GRID_SIZE || y < 0 || y >= GRID_SIZE) {
        return null;
    }
    return grid[y][x];
}

export function setTile(x, y, tileType) {
    if (x >= 0 && x < GRID_SIZE && y >= 0 && y < GRID_SIZE) {
        grid[y][x] = tileType;
    }
}

/*
    Verifie si une position est valide dans la grille et si c'est un bloc
*/

export function isValidPosition(x, y) {
    return x >= 0 && x < GRID_SIZE && y >= 0 && y < GRID_SIZE;
}

export function isBlock(x, y) {
    const tile = getTile(x, y);
    return tile !== null && tile !== TILE_TYPE.EMPTY;
}

/*

    Dommage sur les tuiles en fonction de leur type niveau 1, 2 ou 3 
    Puis on change leur type en conséquence de 3 à 2 ou de 2 à 1 ou de 1 à vide

*/

export function damageBlock(x, y) {
    const tile = getTile(x, y);
    
    if (tile === null || tile === TILE_TYPE.EMPTY) {
        return false;
    }
    
    if (tile === TILE_TYPE.BLOCK_SOLID) {
        setTile(x, y, TILE_TYPE.BLOCK_MEDIUM);
    } else if (tile === TILE_TYPE.BLOCK_MEDIUM) {
        setTile(x, y, TILE_TYPE.BLOCK_FRAGILE);
    } else if (tile === TILE_TYPE.BLOCK_FRAGILE) {
        setTile(x, y, TILE_TYPE.EMPTY);
    }
    
    return true;
}

export function getGrid() {
    return grid.map(row => [...row]);
}

export function getGridSize() {
    return GRID_SIZE;
}
