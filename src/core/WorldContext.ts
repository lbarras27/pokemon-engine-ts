export interface WorldContext {
    update(delta: number): void;
    render(ctx: CanvasRenderingContext2D): void;
}