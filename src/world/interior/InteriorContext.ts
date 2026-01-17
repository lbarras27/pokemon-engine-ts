import type { ContextManager } from "../../core/ContextManager";
import type { WorldContext } from "../../core/WorldContext";
import type { OverworldContext } from "../OverworldContext";
import { InteriorLoader } from "./InteriorLoader";

export class InteriorContext implements WorldContext {
    //private area!: InteriorArea; // TODO
    private area!: any;

    constructor(
        private file: string,
        private returnPos: { x: number, y: number },
        private contextManager: ContextManager,
        private overworld: OverworldContext
    ) {}

    async enter() {
        this.area = await new InteriorLoader().load(this.file);
    }

    update(delta: number) {

        // TODO
        // if (this.playerAtExit()) {
        //     this.exit();
        // }
    }

    render(ctx: CanvasRenderingContext2D) {
        // render interior tiles and NPCs
    }

    private exit() {
        // TODO
        // this.contextManager.set(this.overworld);
        // this.overworld.player.setPosition(
        //     this.returnPos.x,
        //     this.returnPos.y
        // );
    }
}