/**
 * tank.js - Gestion du tank du joueur
 * 
 * Ce fichier gère l'état et les actions du tank : position, direction,
 * niveau de carburant, déplacements (avancer, tourner) et téléportation.
 * C'est l'entité principale contrôlée par le joueur.
 */

import { GRID_SIZE, INITIAL_FUEL, DIRECTION, DIRECTION_VECTORS } from '../config/constants.js';

let posX = 0;
let posY = 0;
let direction = DIRECTION.UP;
let fuel = INITIAL_FUEL;

export function initializeTank() {
    posX = Math.floor(GRID_SIZE / 2);
    posY = Math.floor(GRID_SIZE / 2);
    direction = DIRECTION.UP;
    fuel = INITIAL_FUEL;
}

export function getPosition() {
    return { x: posX, y: posY };
}

export function getDirection() {
    return direction;
}

export function getFuel() {
    return fuel;
}

export function hasFuel() {
    return fuel > 0;
}

export function consumeFuel(amount = 1) {
    fuel = Math.max(0, fuel - amount);
}

export function getForwardPosition() {
    const vector = DIRECTION_VECTORS[direction];
    return {
        x: posX + vector.x,
        y: posY + vector.y
    };
}

export function moveForward() {
    const newPos = getForwardPosition();
    posX = newPos.x;
    posY = newPos.y;
    return true;
}

export function turnLeft() {
    direction = (direction + 3) % 4;
}

export function turnRight() {
    direction = (direction + 1) % 4;
}

export function setPosition(x, y) {
    posX = x;
    posY = y;
}

export function getInitialFuel() {
    return INITIAL_FUEL;
}

export function refillFuel() {
    fuel = INITIAL_FUEL;
}
