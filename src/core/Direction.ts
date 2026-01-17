export type Direction = "up" | "down" | "left" | "right";

export const DX: Record<Direction, number> = {
    up: 0,
    down: 0,
    left: -1,
    right: 1
};

export const DY: Record<Direction, number> = {
    up: -1,
    down: 1,
    left: 0,
    right: 0
};

export const OPPOSITE: Record<Direction, Direction> = {
    up: "down",
    down: "up",
    left: "right",
    right: "left"
};

export const DIR_ANGLE: Record<Direction, number> = {
    up: -Math.PI / 2,
    right: 0,
    down: Math.PI / 2,
    left: Math.PI
};

export const DIRECTION_ORDER: Direction[] = [
    "up",
    "down",
    "left",
    "right"
];