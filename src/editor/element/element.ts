import type { Behavior } from './behavior/behavior';
import type { Renderer } from './renderer/renderer';

export class Element {
  constructor(
    private renderer: Renderer,
    private behavior: Behavior,
    private children: Element[],
  ) {}

  render(): void {
    this.renderer.render();
    for (const childNode of this.children) {
      childNode.render();
    }
  }

  click(x: number, y: number): void {
    if (!this.renderer.isInBounds(x, y)) {
      return;
    }
    for (const childNode of this.children) {
      childNode.click(x, y);
    }
    this.behavior.onClick?.(x, y);
  }

  keydown(key: string): void {
    this.behavior.onKeydown?.(key);
    for (const childNode of this.children) {
      childNode.keydown(key);
    }
  }
}
