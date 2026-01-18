import type { Camera } from "../core/Camera";
import type { ContextManager } from "../core/ContextManager";
import type { WorldRenderer } from "../core/renderer/WorldRenderer";
import type { WorldContext } from "../core/WorldContext";
import type { InputManager } from "../input/InputManager";
import type { Player } from "../player/Player";
import type { PlayerController } from "../player/PlayerController";
import { InteriorContext } from "./interior/InteriorContext";
import type { World } from "./World";

export class OverworldContext implements WorldContext {

    constructor(
        private world: World,
        private player: Player,
        private playerController: PlayerController,
        private renderer: WorldRenderer,
        private camera: Camera,
        private contextManager: ContextManager,
        private input: InputManager
    ) {}

    update(delta: number) {
        this.input.update();
        this.playerController.update(delta, this.input, this.world);

        this.world.update(this.player.x, this.player.y);

        this.camera.follow({ x: this.player.renderX, y: this.player.renderY});
        //this.camera.followSmooth(this.player, delta);

        const event = this.world.getEventAt(this.player.x, this.player.y);
        if (event?.data.onInteract?.startsWith("enter:")) {
            const interiorFile = event.data.onInteract.split(":")[1];
            this.enterInterior(interiorFile);
        }
    }

    render(ctx: CanvasRenderingContext2D) {
        //this.renderer.render(this.world, this.camera); // TODO
        this.renderer.render(this.world, this.camera); // TODO
        this.player.render(ctx, this.camera);
    }

    private async enterInterior(file: string) {
        const interior = new InteriorContext(
            file,
            { x: this.player.x, y: this.player.y },
            this.contextManager,
            this
        );

        await interior.enter();
        this.contextManager.set(interior);
    }
}