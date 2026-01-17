export interface EventData {
    id: string;
    x: number;
    y: number;
    type: "trigger" | "interact";
    onEnter?: string;
    onInteract?: string;
}