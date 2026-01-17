export interface WorldChunk {
    chunkX: number;
    chunkY: number;
    tiles: number[]; // CHUNK_SIZE^2
}