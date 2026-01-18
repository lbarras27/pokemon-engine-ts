import { DX, DY, type Direction } from "../core/Direction";
import type { InputManager } from "../input/InputManager";
import type { World } from "../world/World";
import type { Player } from "./Player";

export class PlayerController {

    constructor(private player: Player) {}

    update(
        delta: number,
        input: InputManager,
        world: World
    ) {

        this.player.update(delta);

        if (this.player.moving) return;

        const dir = this.readDirection(input);
        if (!dir) return;

        const nextX = this.player.x + DX[dir];
        const nextY = this.player.y + DY[dir];

        if (!world.isWalkable(nextX, nextY)) {
            this.player.face(dir);
            return;
        }

        this.player.startMove(dir);
    }

    private readDirection(input: InputManager): Direction | null {
        if (input.isDown("up")) return "up";
        if (input.isDown("down")) return "down";
        if (input.isDown("left")) return "left";
        if (input.isDown("right")) return "right";
        return null;

    }
}