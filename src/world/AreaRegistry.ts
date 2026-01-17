import type { WorldArea } from "./WorldArea";

export class AreaRegistry {
    private areas: WorldArea[] = [];

    add(area: WorldArea) {
        this.areas.push(area);
    }

    getAll(): WorldArea[] {
        return this.areas;
    }
}