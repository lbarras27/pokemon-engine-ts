import type { WorldArea } from "./WorldArea";

export class AreaLoader {
    async load(url: string): Promise<WorldArea> {
        const res = await fetch(url);
        return res.json();
    }
}