export class InteriorLoader {
    async load(file: string) {
        const res = await fetch(`assets/interiors/${file}`);
        return res.json();
    }
}