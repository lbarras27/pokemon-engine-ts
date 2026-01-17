export class Game {
  private lastTime = 0;

  constructor(private ctx: CanvasRenderingContext2D) {}

  start() {
    requestAnimationFrame(this.loop.bind(this));
  }

  private loop(timestamp: number) {
    const delta = timestamp - this.lastTime;
    this.lastTime = timestamp;

    this.update(delta);
    this.render();

    requestAnimationFrame(this.loop.bind(this));
  }

  private update(delta: number) {
    // update player position, battles, animations...
  }

  private render() {
    this.ctx.clearRect(0, 0, 800, 600);
    // draw tiles, characters, etc.
  }
}