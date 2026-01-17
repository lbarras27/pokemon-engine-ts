import type { NPCData } from "./NPCData";

export class NPC {
    constructor(public data: NPCData) {}

    interact() {
        if (this.data.dialogue) {
            console.log(this.data.dialogue.join("\n"));
        }
    }
}