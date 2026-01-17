import type { WorldContext } from "./WorldContext";

export class ContextManager {
    private current!: WorldContext;

    set(context: WorldContext) {
        this.current = context;
    }

    update(delta: number) {
        this.current.update(delta);
    }

    render(ctx: CanvasRenderingContext2D) {
        this.current.render(ctx);
    }
}