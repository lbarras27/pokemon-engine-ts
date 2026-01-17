import type { WorldChunk } from "./WorldChunk";
import { chunkKey } from "./chunkKey";
import { ChunkBuilder } from "./ChunkBuilder";
import { CHUNK_SIZE, CHUNK_RADIUS } from "../config/world";

export class ChunkManager {
    private chunks = new Map<string, WorldChunk>();

    constructor(private builder: ChunkBuilder) {}

    update(playerX: number, playerY: number) {
        const pcx = Math.floor(playerX / CHUNK_SIZE);
        const pcy = Math.floor(playerY / CHUNK_SIZE);

        const needed = new Set<string>();

        for (let dy = -CHUNK_RADIUS; dy <= CHUNK_RADIUS; dy++) {
            for (let dx = -CHUNK_RADIUS; dx <= CHUNK_RADIUS; dx++) {
                const cx = pcx + dx;
                const cy = pcy + dy;
                const key = chunkKey(cx, cy);

                needed.add(key);

                if (!this.chunks.has(key)) {
                    this.chunks.set(key, this.builder.build(cx, cy));
                }
            }
        }

        for (const key of this.chunks.keys()) {
            if (!needed.has(key)) {
                this.chunks.delete(key);
            }
        }
    }

    get chunksLoaded() {
        return this.chunks.values();
    }
}