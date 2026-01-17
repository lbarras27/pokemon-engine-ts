export type inputAction =
    | "up"
    | "down"
    | "left"
    | "right"
    | "interact"
    | "run";

export class InputManager {
    private keys = new Set<string>();
    private actions = new Set<inputAction>();

    constructor() {
        window.addEventListener("keydown", e => this.keys.add(e.code));
        window.addEventListener("keyup", e => this.keys.delete(e.code));
    }

    update() {
        this.actions.clear();

        if (this.keys.has("ArrowUp") || this.keys.has("KeyW")) {
            this.actions.add("up");
        }
        if (this.keys.has("ArrowDown") || this.keys.has("KeyS")) {
            this.actions.add("down");
        }
        if (this.keys.has("ArrowLeft") || this.keys.has("KeyA")) {
            this.actions.add("left");
        }
        if (this.keys.has("ArrowRight") || this.keys.has("KeyD")) {
            this.actions.add("right");
        }
        if (this.keys.has("KeyZ") || this.keys.has("Enter")) {
            this.actions.add("interact");
        }
        if (this.keys.has("ShiftLeft")) {
            this.actions.add("run");
        }
    }

    isDown(action: inputAction): boolean {
        return this.actions.has(action);
    }
}