import { HEIGHT, WIDTH } from '../const';
import { CanvasCtx } from './canvas-ctx';
import { ElementFactory } from './element/element-factory';
import { NodeTree } from './node/node-tree';

export class Editor {
  private canvasCtx: CanvasCtx;
  private elementFactory: ElementFactory;
  private nodeTree: NodeTree;

  constructor(private canvas: HTMLCanvasElement) {
    this.canvasCtx = new CanvasCtx(canvas.getContext('2d')!);
    this.nodeTree = new NodeTree();
    this.elementFactory = new ElementFactory(this.canvasCtx, this.nodeTree);
  }

  start() {
    this.setDimensions();

    let rootElement = this.createRootElement();

    const renderEditor = () => {
      this.canvasCtx.clear(0, 0, WIDTH, HEIGHT);
      rootElement.render();
    };

    const removeTreeUpdateObserver = this.nodeTree.onTreeUpdated(() => {
      rootElement = this.createRootElement();
      renderEditor();
    });

    const onClick = (e: MouseEvent) => {
      rootElement.click(e.offsetX * 2, e.offsetY * 2);
    };

    const onKeydown = (e: KeyboardEvent) => {
      rootElement.keydown(e.key);
    };

    renderEditor();
    this.canvas.addEventListener('click', onClick);
    window.addEventListener('keydown', onKeydown);

    return () => {
      removeTreeUpdateObserver();
      this.canvas.removeEventListener('click', onClick);
      window.removeEventListener('keydown', onKeydown);
    };
  }

  private createRootElement() {
    return this.elementFactory.create(this.nodeTree.getRoot());
  }

  private setDimensions() {
    this.canvas.width = WIDTH;
    this.canvas.height = HEIGHT;
    this.canvas.style.width = `${WIDTH / 2}px`;
    this.canvas.style.height = `${HEIGHT / 2}px`;
  }
}
