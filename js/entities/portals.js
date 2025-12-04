/**
 * portals.js - Gestion des portails de téléportation
 * 
 * Ce fichier gère la génération et le placement des portails dans les zones
 * extrêmes de la grille. Les portails permettent au tank de se téléporter
 * instantanément vers un autre portail aléatoire.
 */

import { GRID_SIZE, TILE_TYPE } from '../config/constants.js';

let portals = [];
const PORTAL_COUNT = 3;

const EXTREME_ZONES = [
    { minX: 0, maxX: 3, minY: 0, maxY: 3 },
    { minX: GRID_SIZE - 4, maxX: GRID_SIZE - 1, minY: 0, maxY: 3 },
    { minX: 0, maxX: 3, minY: GRID_SIZE - 4, maxY: GRID_SIZE - 1 },
    { minX: GRID_SIZE - 4, maxX: GRID_SIZE - 1, minY: GRID_SIZE - 4, maxY: GRID_SIZE - 1 },
    { minX: Math.floor(GRID_SIZE / 2) - 2, maxX: Math.floor(GRID_SIZE / 2) + 2, minY: 0, maxY: 2 },
    { minX: Math.floor(GRID_SIZE / 2) - 2, maxX: Math.floor(GRID_SIZE / 2) + 2, minY: GRID_SIZE - 3, maxY: GRID_SIZE - 1 }
];

function findValidPortalPosition(zone, tankX, tankY, treasures, combos, fuelCans, grid) {
    let attempts = 0;
    const maxAttempts = 50;
    
    while (attempts < maxAttempts) {
        const x = zone.minX + Math.floor(Math.random() * (zone.maxX - zone.minX + 1));
        const y = zone.minY + Math.floor(Math.random() * (zone.maxY - zone.minY + 1));
        
        if (x < 0 || x >= GRID_SIZE || y < 0 || y >= GRID_SIZE) {
            attempts++;
            continue;
        }
        
        if (grid[y][x] !== TILE_TYPE.EMPTY) {
            attempts++;
            continue;
        }
        
        if (x === tankX && y === tankY) {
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
        
        if (portals.some(p => p.x === x && p.y === y)) {
            attempts++;
            continue;
        }
        
        return { x, y };
    }
    
    return null;
}

export function generatePortals(tankX, tankY, treasures, combos, fuelCans, grid) {
    portals = [];
    const shuffledZones = [...EXTREME_ZONES].sort(() => Math.random() - 0.5);
    
    for (let i = 0; i < PORTAL_COUNT && i < shuffledZones.length; i++) {
        const zone = shuffledZones[i];
        const pos = findValidPortalPosition(zone, tankX, tankY, treasures, combos, fuelCans, grid);
        if (pos) {
            portals.push({ x: pos.x, y: pos.y, id: i });
        }
    }
}

export function getPortals() {
    return [...portals];
}

export function getPortalAt(x, y) {
    return portals.find(p => p.x === x && p.y === y) || null;
}

export function teleportToRandomPortal(currentX, currentY) {
    const otherPortals = portals.filter(p => !(p.x === currentX && p.y === currentY));
    
    if (otherPortals.length === 0) {
        return null;
    }
    
    const randomIndex = Math.floor(Math.random() * otherPortals.length);
    const destination = otherPortals[randomIndex];
    
    return { x: destination.x, y: destination.y };
}

export function resetPortals() {
    portals = [];
}
