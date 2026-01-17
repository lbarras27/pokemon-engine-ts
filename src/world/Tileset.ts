import type { Tile } from "./Tile";

export const Tileset: Record<number, Tile> = {
    0: { id: 0, name: "Grass", solid: false, color: "#4CAF50" },
    1: { id: 1, name: "Wall", solid: true, color: "#2E7D32" },
};