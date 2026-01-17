import type { WorldArea } from "./WorldArea";
import { AreaLoader } from "./AreaLoader";
import type { AreaIndex } from "./AreaIndex";
import type { AreaMeta } from "./AreaMeta";

export class AreaManager {
    private loaded = new Map<string, WorldArea>();
    private loader = new AreaLoader();

    constructor(
        private index: AreaIndex
    ) {}

    async update(playerX: number, playerY: number) {
        for (const meta of this.index.getAll()) {
            const PADDING = 64;
            const relevant = this.intersects(meta, playerX, playerY, PADDING);

            if (relevant && !this.loaded.has(meta.id)) {
                const area = await this.loader.load(`src/world/areas/${meta.file}`);
                this.loaded.set(meta.id, area);
            }

            if (!relevant && this.loaded.has(meta.id)) {
                this.loaded.delete(meta.id);
            }
        }


        // unload far areas
    }

    private intersects(area: AreaMeta, x: number, y: number, padding: number): boolean {
        return !(
            x + padding < area.originX ||
            x - padding > area.originX + area.width ||
            y + padding < area.originY ||
            y - padding > area.originY + area.height
        );
    }

    getAreas(): Iterable<WorldArea> {
        return this.loaded.values();
    }
}