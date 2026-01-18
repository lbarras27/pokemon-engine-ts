import type { Camera } from "../core/Camera";
import { DX, DY, type Direction } from "../core/Direction";
import type { World } from "../world/World";

export class Player {
    x = 0;
    y = 0;

    renderX = 0;
    renderY = 0;

    spriteWidth = 15;
    spriteHeight = 22;

    facing: Direction = "down";
    moveSpeed = 4; // tiles per second
    // animation
    moving = false;
    animTime = 0;

    private moveFromX = 0;
    private moveFromY = 0;
    private moveToX = 0;
    private moveToY = 0;
    private moveProgress = 0;

    constructor(
        private sprite: HTMLImageElement,
        private tileSize: number
    ) {}

    face(dir: Direction) {
        this.facing = dir;
    }

    render(ctx: CanvasRenderingContext2D, camera: Camera) {
        const frame = this.getAnimationFrame();
        const column = this.getDirectionRow();

        const sx = column * this.spriteWidth;
        const sy = frame * this.spriteHeight;

        const screen = camera.worldToScreen(this.renderX, this.renderY);

        const drawX = Math.floor(screen.x + this.tileSize / 2 - this.spriteWidth / 2);
        const drawY = Math.floor(screen.y + this.tileSize / 2 - this.spriteHeight / 2);

        ctx.save();

        if (this.facing === "right") {
            ctx.translate(drawX + this.spriteWidth, drawY);
            ctx.scale(-1, 1);

            ctx.drawImage(
                this.sprite,
                sx,
                sy,
                this.spriteWidth,
                this.spriteHeight,
                0,
                0,
                this.spriteWidth,
                this.spriteHeight
            );

        } else {

            ctx.drawImage(
                this.sprite,
                sx,
                sy,
                this.spriteWidth,
                this.spriteHeight,
                drawX,
                drawY,
                this.spriteWidth,
                this.spriteHeight
            );
        }

        ctx.restore();
    }

    update(delta: number) {
        if (this.moving) {
            this.moveProgress += delta * this.moveSpeed;
            this.animTime += delta;
            this.interpolate();
        } else {
            this.animTime = 0;
        }

        if (this.moveProgress >= 1) {
            this.finishMove();
        }
    }

    startMove(dir: Direction) {
        this.facing = dir;
        this.moving = true;
        this.moveProgress = 0;

        this.moveFromX = this.x;
        this.moveFromY = this.y;
        this.moveToX = this.x + DX[dir];
        this.moveToY = this.y + DY[dir];
    }

    private interpolate() {
        this.renderX = this.moveFromX + (this.moveToX - this.moveFromX) * this.moveProgress;
        this.renderY = this.moveFromY + (this.moveToY - this.moveFromY) * this.moveProgress;
    }

    private finishMove() {
        this.x = this.moveToX;
        this.y = this.moveToY;

        this.renderX = this.x;
        this.renderY = this.y;

        this.moving = false;
    }

    private getAnimationFrame(): number {
        if (!this.moving) return 0;
        
        const speed = 8; // frames/sec
        const t = Math.floor(this.animTime * speed) % 4;

        return t === 0 ? 1 : t === 2 ? 2 : 0;
    }

    private getDirectionRow(): number {
        switch (this.facing) {
            case "down": return 0;
            case "left": return 2;
            case "right": return 2;
            case "up": return 1;
        }
    }
}