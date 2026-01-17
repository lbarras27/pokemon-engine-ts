import type { EventData } from "./events/EventData";
import type { NPCData } from "./npc/NPCData";

export interface WorldArea {
    id: string;
    originX: number;
    originY: number;
    width: number;
    height: number;
    tiles: number[];

    npcs?: NPCData[];
    events?: EventData[];
}