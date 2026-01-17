import { DX, DY, type Direction } from "../core/Direction";
import type { InputManager } from "../input/InputManager";
import type { World } from "../world/World";
import type { Player } from "./Player";

export class PlayerController {
    private moving = false;
    private moveProgress = 0;
    private  dir: Direction = "down";

    constructor(private player: Player) {}

    update(
        delta: number,
        input: InputManager,
        world: World
    ) {
        if (this.moving) {
            this.continueMove(delta);
            return;
        }

        const dir = this.readDirection(input);
        if (!dir) return;

        const nextX = this.player.x + DX[dir];
        const nextY = this.player.y + DY[dir];

        // if (!world.isWalkable(nextX, nextY)) {
        //     this.player.face(dir);
        //     return;
        // }

        this.startMove(dir);
    }

    private readDirection(input: InputManager): Direction | null {
        if (input.isDown("up")) return "up";
        if (input.isDown("down")) return "down";
        if (input.isDown("left")) return "left";
        if (input.isDown("right")) return "right";
        return null;
    }

    private startMove(dir: Direction) {
        this.moving = true;
        this.moveProgress = 0;
        this.dir = dir;
        this.player.face(dir);
    }

    private continueMove(delta: number) {
        const speed = 6;
        this.moveProgress += delta * speed;

        if (this.moveProgress >= 1) {
            this.player.x += DX[this.dir];
            this.player.y += DY[this.dir];
            this.moving = false;
        }
    }
}