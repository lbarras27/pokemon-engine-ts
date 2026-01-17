import { World } from "../../world/World";
import { TILE_SIZE, CHUNK_SIZE } from "../../config/world";


export class WorldRenderer {
    constructor(
        private ctx: CanvasRenderingContext2D,
        private camera: { x: number; y: number }
    ) {}

    render(world: World) {
        for (const chunk of world.visibleChunks) {
            for (let y = 0; y < CHUNK_SIZE; y++) {
                for (let x = 0; x < CHUNK_SIZE; x++) {
                    const tile = chunk.tiles[y * CHUNK_SIZE + x];

                    this.ctx.fillStyle = tile === 1 ? "#2E7D32" : "#4CAF50";

                    const worldX = (chunk.chunkX * CHUNK_SIZE + x) * TILE_SIZE;
                    const worldY = (chunk.chunkY * CHUNK_SIZE + y) * TILE_SIZE;
                    //console.log(`${worldX}:${worldY} T${tile}`);
                    this.ctx.fillRect(
                        worldX - this.camera.x,
                        worldY - this.camera.y,
                        TILE_SIZE,
                        TILE_SIZE
                    );
                }
            }
        }
    }
}