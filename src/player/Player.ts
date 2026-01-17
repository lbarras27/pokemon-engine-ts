import type { Camera } from "../core/Camera";
import type { Direction } from "../core/Direction";
import type { World } from "../world/World";

export class Player {
    x = 0;
    y = 0;
    facing: Direction = "down";

    face(dir: Direction) {
        this.facing = dir;
    }

    render(ctx: CanvasRenderingContext2D, camera: Camera) {
        
    }

    update(delta: number, world: World) {
        
    }
}