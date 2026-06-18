import { WIDTH, HEIGHT } from '../const';
import { InputManager } from './input/input-manager';
import { CanvasRenderer } from './renderer/canvas-renderer';
import { Store } from './state/store';

export class Editor {
  private store: Store;
  private canvasRenderer: CanvasRenderer;
  private inputManager: InputManager;

  constructor(canvas: HTMLCanvasElement) {
    this.store = new Store();
    this.canvasRenderer = new CanvasRenderer(canvas, WIDTH, HEIGHT);
    this.inputManager = new InputManager(canvas, this.store);
  }

  public start() {
    const listenerRemovers = [
      this.store.onStateChanged((newState) => {
        this.canvasRenderer.render(newState);
      }),
      this.inputManager.setupListeners(),
    ];

    this.canvasRenderer.render(this.store.getState());

    return () => listenerRemovers.forEach((lr) => lr());
  }
}
