import type { WorldChunk } from "./WorldChunk";
import { CHUNK_SIZE } from "../config/world";
import type { AreaManager } from "./AreaManager";

export class ChunkBuilder {
    constructor(private areaManager: AreaManager) {}

    build(chunkX: number, chunkY: number): WorldChunk {
        const tiles = new Array(CHUNK_SIZE * CHUNK_SIZE).fill(0);

        const baseX = chunkX * CHUNK_SIZE;
        const baseY = chunkY * CHUNK_SIZE;

        for (let y = 0; y < CHUNK_SIZE; y++) {
            for (let x = 0; x < CHUNK_SIZE; x++) {
                const worldX = baseX + x;
                const worldY = baseY + y;
                tiles[y * CHUNK_SIZE + x] = this.getTileFromAreas(worldX, worldY);
            }
        }

        return { chunkX, chunkY, tiles };
    }

    private getTileFromAreas(x: number, y: number): number {
        for (const area of this.areaManager.getAreas()) {
            if (
                x >= area.originX && x < area.originX + area.width &&
                y >= area.originY && y < area.originY + area.height
            ) {
                const lx = x - area.originX;
                const ly = y - area.originY;
                return area.tiles[ly * area.width + lx];
            }
        }

        return 0; // default terrain
    }
}