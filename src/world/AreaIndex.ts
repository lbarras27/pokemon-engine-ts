import type { AreaMeta } from "./AreaMeta";

export class AreaIndex {
    private metas: AreaMeta[] = [];

    async load(url: string) {
        const res = await fetch(url);
        this.metas = await res.json();
    }

    getAll(): AreaMeta[] {
        return this.metas;
    }
}