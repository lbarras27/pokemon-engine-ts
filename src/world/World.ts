import { ChunkManager } from "./ChunkManager";
import { CHUNK_SIZE } from "../config/world";
import { WorldEvent } from "./events/WorldEvent";
import { NPC } from "./npc/NPC";
import type { AreaManager } from "./AreaManager";

export class World {

    constructor(
        private areaManager: AreaManager,
        private chunkManager: ChunkManager
    ) {}

    // private chunkManager = new ChunkManager(
    //     new ChunkBuilder(AreaRegistry)
    // );

    async update(playerX: number, playerY: number) {
        await this.areaManager.update(playerX, playerY);
        this.chunkManager.update(playerX, playerY);
    }

    getTileAt(x: number, y: number): number {
        const cx = Math.floor(x / CHUNK_SIZE);
        const cy = Math.floor(y / CHUNK_SIZE);

        for (const chunk of this.chunkManager.chunksLoaded) {
            if (chunk.chunkX === cx && chunk.chunkY === cy) {
                const lx = x - cx * CHUNK_SIZE;
                const ly = y - cy * CHUNK_SIZE;
                return chunk.tiles[ly * CHUNK_SIZE + lx];
            }
        }

        return 0;
    }

    isWalkable(x: number, y: number): boolean {
        const tileId = this.getTileAt(x, y);
        return tileId === 0
    }

    getNPCsNear(x: number, y: number): NPC[] {
        return [...this.areaManager.getAreas()]
            .flatMap(a => a.npcs ?? [])
            .filter(n => Math.abs(n.x - x) <= 1 && Math.abs(n.y - y) <= 1)
            .map(n => new NPC(n));
    }

    getEventAt(x: number, y: number): WorldEvent | null {
        for (const area of this.areaManager.getAreas()) {
            for (const event of area.events ?? []) {
                if (event.x === x && event.y === y) {
                    return new WorldEvent(event);
                }
            }
        }

        return null;
    }

    get visibleChunks() {
        return this.chunkManager.chunksLoaded;
    }
}