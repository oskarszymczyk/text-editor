import type { Node } from '../node/node';
import type { NodeTree } from '../node/node-tree';
import type { NodeView } from '../node/node-view';
import type { CanvasCtx } from '../canvas-ctx';
import { RootBehavior } from './behavior/root-behavior';
import { Element } from './element';
import type { Renderer } from './renderer/renderer';
import { RectangleRenderer } from './renderer/rectangle-view';
import { TextRowRenderer } from './renderer/text-row-view';
import type { Behavior } from './behavior/behavior';

export class ElementFactory {
  constructor(
    private canvasCtx: CanvasCtx,
    private nodeTree: NodeTree,
  ) {}

  create(node: Node): Element {
    let children: Element[] = [];
    if ('children' in node) {
      children = Object.values(node.children)
        .map((childrenList) => childrenList.map((c) => this.create(c)))
        .flat();
    }

    return new Element(
      this.getRenderer(node.view),
      this.getBehavior(node),
      children,
    );
  }

  private getBehavior(node: Node): Behavior {
    switch (node.type) {
      case 'root':
        return new RootBehavior(node, this.nodeTree);
      default:
        return {};
    }
  }

  private getRenderer(view: NodeView): Renderer {
    switch (view.type) {
      case 'rectangle':
        return new RectangleRenderer(this.canvasCtx, view);
      case 'text':
        return new TextRowRenderer(this.canvasCtx, view);
    }
  }
}
