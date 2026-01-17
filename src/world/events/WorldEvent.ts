import type { EventData } from "./EventData";

export class WorldEvent {
    constructor(public data: EventData) {}

    trigger() {
        if (this.data.onEnter) {
            console.log(`Trigger event: ${this.data.onEnter}`);
        }
    }

    interact() {
        if (this.data.onInteract) {
            console.log(`Interact event: ${this.data.onInteract}`);
        }
    }
}