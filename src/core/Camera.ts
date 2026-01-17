export class Camera {
    x = 0;
    y = 0;

    constructor(
        public viewportWidth: number,
        public viewportHeight: number,
        public tileSize: number
    ) {}

    follow(target: { x: number, y: number }) {
        this.x = target.x * this.tileSize - this.viewportWidth / 2 + this.tileSize / 2;
        this.y = target.y * this.tileSize - this.viewportHeight / 2 + this.tileSize / 2;
    }

    followSmooth(target: { x: number, y: number }, delta: number) {
        const targetX = target.x * this.tileSize - this.viewportWidth / 2 + this.tileSize / 2;
        const targetY = target.y * this.tileSize - this.viewportHeight / 2 + this.tileSize / 2;

        const speed = 10;
        this.x += (targetX - this.x) * delta * speed;
        this.y += (targetY - this.y) * delta * speed;
    }

    worldToScreen(wx: number, wy: number) {
        return {
            x: wx * this.tileSize - this.x,
            y: wy * this.tileSize - this.y
        };
    }

    clamp(
        worldWidth: number,
        worldHeight: number
    ) {
        const maxX = worldWidth * this.tileSize - this.viewportWidth;
        const maxY = worldHeight * this.tileSize - this.viewportHeight;

        this.x = Math.max(0, Math.min(this.x, maxX));
        this.y = Math.max(0, Math.min(this.y, maxY));
    }
}