import type { BaseNodeView } from '../../node/node-view';
import type { CanvasCtx } from '../../canvas-ctx';

export abstract class Renderer<T extends BaseNodeView = BaseNodeView> {
  constructor(
    protected canvasCtx: CanvasCtx,
    protected props: T,
  ) {}

  abstract render(): void;
  abstract isInBounds(x: number, y: number): boolean;
}
