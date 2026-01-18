import { World } from "./world/World";
import { WorldRenderer } from "./core/renderer/WorldRenderer";
import { TILE_SIZE } from "./config/world";
import { ChunkManager } from "./world/ChunkManager";
import { ChunkBuilder } from "./world/ChunkBuilder";
import { AreaManager } from "./world/AreaManager";
import { AreaIndex } from "./world/AreaIndex";
import { OverworldContext } from "./world/OverworldContext";
import { ContextManager } from "./core/ContextManager";
import { Camera } from "./core/Camera";
import { Player } from "./player/Player";
import { PlayerController } from "./player/PlayerController";
import { InputManager } from "./input/InputManager";
import { loadImage } from "./assets/loadImage";

const canvas = document.getElementById("game") as HTMLCanvasElement;
const ctx = canvas.getContext("2d")!;
ctx.imageSmoothingEnabled = false;


const areaIndex = new AreaIndex();
await areaIndex.load("src/world/areas/index.json");
const areaManager = new AreaManager(areaIndex);

const chunkManager = new ChunkManager(
    new ChunkBuilder(areaManager)
);

const inputManager = new InputManager();

const sprite = await loadImage("assets/hero_spritesheet2.png");
const player = new Player(sprite, TILE_SIZE);
player.x = 110;
player.y = 61;
player.renderX = 110;
player.renderY = 61;

const playerController = new PlayerController(player);

const world = new World(areaManager, chunkManager);

const camera = new Camera(320, 320, TILE_SIZE);

const worldRenderer = new WorldRenderer(TILE_SIZE, ctx);

const contextManager = new ContextManager();
const overworld = new OverworldContext(
  world,
  player,
  playerController,
  worldRenderer,
  camera,
  contextManager,
  inputManager
);
contextManager.set(overworld);

let last = performance.now();

function gameLoop(now: number) {
  const delta = (now - last) / 1000;
  last = now;

  contextManager.update(delta);

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  contextManager.render(ctx);

  requestAnimationFrame(gameLoop);
}

requestAnimationFrame(gameLoop);
