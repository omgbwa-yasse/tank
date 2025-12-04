/**
 * constants.js - Constantes de configuration du jeu
 * 
 * Ce fichier contient toutes les constantes utilisées dans le jeu :
 * taille de la grille, carburant initial, points, types de tuiles,
 * directions et vecteurs de déplacement.
 */

export const GRID_SIZE = 15;
export const INITIAL_FUEL = 50;
export const TREASURE_COUNT = 20;
export const POINTS_TREASURE = 1000;
export const POINTS_MOVE = -15;
export const POINTS_SHOOT = -10;

export const TILE_TYPE = {
    EMPTY: 0,
    BLOCK_FRAGILE: 1,
    BLOCK_MEDIUM: 2,
    BLOCK_SOLID: 3
};

export const DIRECTION = {
    UP: 0,
    RIGHT: 1,
    DOWN: 2,
    LEFT: 3
};

export const DIRECTION_VECTORS = {
    [DIRECTION.UP]: { x: 0, y: -1 },
    [DIRECTION.RIGHT]: { x: 1, y: 0 },
    [DIRECTION.DOWN]: { x: 0, y: 1 },
    [DIRECTION.LEFT]: { x: -1, y: 0 }
};

export const DIRECTION_ANGLES = {
    [DIRECTION.UP]: 180,
    [DIRECTION.RIGHT]: 270,
    [DIRECTION.DOWN]: 0,
    [DIRECTION.LEFT]: 90
};
