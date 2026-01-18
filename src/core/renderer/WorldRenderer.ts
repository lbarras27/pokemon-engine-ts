import { World } from "../../world/World";
import { TILE_SIZE, CHUNK_SIZE } from "../../config/world";
import type { Camera } from "../Camera";


export class WorldRenderer {
    constructor(
        private tileSize: number,
        private ctx: CanvasRenderingContext2D
    ) {}

    render(
        world: World,
        camera: Camera
    ) {

        const startX = Math.floor(camera.x / this.tileSize);
        const startY = Math.floor(camera.y / this.tileSize);

        const endX = Math.ceil((camera.x + camera.viewportWidth) / this.tileSize);
        const endY = Math.ceil((camera.y + camera.viewportHeight) / this.tileSize);

        // Draw ground layer
        for (let y = startY; y <= endY; y++) {
            for (let x = startX; x <= endX; x++) {
                const tileId = world.getTileAt(x, y);
                this.drawTile(tileId, x, y, camera);
            }
        }

        // Draw object layer
        // for (let y = startY; y <= endY; y++) {
        //     for (let x = startX; x <= endX; x++) {
        //         const tileId = world.getTileAt(x, y, "object");
        //         this.drawTile(tileId, x, y, camera);
        //     }
        // }
    }

    private drawTile(
        tileId: number,
        wx: number,
        wy: number,
        camera: Camera
    ) {
        const screen = camera.worldToScreen(wx, wy);

        this.ctx.fillStyle = tileId === 1 ? "#2E7D32" : "#4CAF50";
        this.ctx.fillRect(
            Math.floor(screen.x),
            Math.floor(screen.y),
            TILE_SIZE,
            TILE_SIZE
        );

        // const tileSize = this.tileSize;
        // this.ctx.drawImage(
        //     this.tileset,
        //     sx,
        //     sy,
        //     tileSize,
        //     tileSize,
        //     Math.floor(screen.x),
        //     Math.floor(screen.y),
        //     tileSize,
        //     tileSize
        // );
    }
}