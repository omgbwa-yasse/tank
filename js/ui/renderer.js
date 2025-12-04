/**
 * renderer.js - Moteur de rendu graphique
 * 
 * Ce fichier gère le rendu visuel de la grille de jeu, incluant
 * les tuiles, le tank, les trésors, combos, carburant, portails
 * et les effets visuels de tir.
 */

import { TILE_TYPE, DIRECTION_ANGLES } from '../config/constants.js';
import { getGrid, getGridSize } from '../entities/maze.js';
import { getTreasures } from '../entities/treasures.js';
import { getPosition, getDirection, getFuel, getInitialFuel } from '../entities/tank.js';
import { getCombos, COMBO_TYPE } from '../entities/combos.js';
import { getFuelCans } from '../entities/fuel.js';
import { getPortals } from '../entities/portals.js';
import { getCurrentLevel, getTankImage } from '../systems/levels.js';

let gridContainer = null;

function getTileClass(tileType) {
    switch (tileType) {
        case TILE_TYPE.EMPTY:
            return 'tile-empty';
        case TILE_TYPE.BLOCK_FRAGILE:
            return 'tile-fragile';
        case TILE_TYPE.BLOCK_MEDIUM:
            return 'tile-medium';
        case TILE_TYPE.BLOCK_SOLID:
            return 'tile-solid';
        default:
            return 'tile-empty';
    }
}

export function initializeRenderer() {
    gridContainer = document.getElementById('maze-grid');
}

export function renderGrid() {
    if (!gridContainer) return;
    
    const grid = getGrid();
    const gridSize = getGridSize();
    const treasures = getTreasures();
    const tankPos = getPosition();
    const tankDirection = getDirection();
    const combos = getCombos();
    const fuelCans = getFuelCans();
    const portalsList = getPortals();
    
    gridContainer.innerHTML = '';
    gridContainer.style.gridTemplateColumns = `repeat(${gridSize}, 1fr)`;
    gridContainer.style.gridTemplateRows = `repeat(${gridSize}, 1fr)`;
    
    for (let y = 0; y < gridSize; y++) {
        for (let x = 0; x < gridSize; x++) {
            const tile = document.createElement('div');
            const tileValue = grid[y][x];
            tile.className = `tile ${getTileClass(tileValue)}`;
            tile.dataset.x = x;
            tile.dataset.y = y;
            
            if (tileValue > 0) {
                const durabilityElement = document.createElement('span');
                durabilityElement.className = 'tile-durability';
                durabilityElement.textContent = tileValue;
                tile.appendChild(durabilityElement);
            }
            
            const isEmptyTile = tileValue === TILE_TYPE.EMPTY;
            
            const hasTreasureHere = treasures.some(t => t.x === x && t.y === y);
            if (hasTreasureHere && isEmptyTile) {
                const treasureElement = document.createElement('div');
                treasureElement.className = 'treasure';
                treasureElement.innerHTML = '💎';
                tile.appendChild(treasureElement);
            }
            
            const comboHere = combos.find(c => c.x === x && c.y === y);
            if (comboHere && isEmptyTile) {
                const comboElement = document.createElement('div');
                comboElement.className = 'combo';
                if (comboHere.type === COMBO_TYPE.DISTANCE) {
                    comboElement.classList.add('combo-distance');
                    comboElement.innerHTML = '🎯';
                } else if (comboHere.type === COMBO_TYPE.EXPLOSION) {
                    comboElement.classList.add('combo-explosion');
                    comboElement.innerHTML = '💣';
                } else if (comboHere.type === COMBO_TYPE.UPGRADE) {
                    comboElement.classList.add('combo-upgrade');
                    comboElement.innerHTML = '⬆️';
                } else if (comboHere.type === COMBO_TYPE.MISSILE) {
                    comboElement.classList.add('combo-missile');
                    comboElement.innerHTML = '🚀';
                }
                tile.appendChild(comboElement);
            }
            
            const fuelCanHere = fuelCans.find(f => f.x === x && f.y === y);
            if (fuelCanHere && isEmptyTile) {
                const fuelElement = document.createElement('div');
                fuelElement.className = 'fuel-can';
                fuelElement.innerHTML = '⛽';
                tile.appendChild(fuelElement);
            }
            
            const portalHere = portalsList.find(p => p.x === x && p.y === y);
            if (portalHere && isEmptyTile) {
                const portalElement = document.createElement('div');
                portalElement.className = 'portal';
                portalElement.innerHTML = '🌀';
                tile.appendChild(portalElement);
            }
            
            if (tankPos.x === x && tankPos.y === y) {
                const tankElement = document.createElement('div');
                tankElement.className = `tank tank-level-${getCurrentLevel()}`;
                tankElement.style.transform = `rotate(${DIRECTION_ANGLES[tankDirection]}deg)`;
                
                const tankImg = document.createElement('img');
                tankImg.src = getTankImage();
                tankImg.alt = `Tank Niveau ${getCurrentLevel()}`;
                tankElement.appendChild(tankImg);
                
                tile.appendChild(tankElement);
            }
            
            gridContainer.appendChild(tile);
        }
    }
}

export function showShootEffect(x, y) {
    const tiles = gridContainer.querySelectorAll('.tile');
    const gridSize = getGridSize();
    const index = y * gridSize + x;
    
    if (tiles[index]) {
        tiles[index].classList.add('shoot-effect');
        setTimeout(() => {
            tiles[index].classList.remove('shoot-effect');
        }, 200);
    }
}
