import type { Cursor } from '../state/models/cursor';
import type { Node } from '../state/models/document';
import type { EditorState } from '../state/store';

export class CanvasRenderer {
  private ctx: CanvasRenderingContext2D;
  private width: number;
  private height: number;

  constructor(canvas: HTMLCanvasElement, width: number, height: number) {
    this.ctx = canvas.getContext('2d')!;
    this.width = width;
    this.height = height;

    const dpr = window.devicePixelRatio;
    canvas.width = this.width * dpr;
    canvas.height = this.height * dpr;
    this.ctx.scale(dpr, dpr);
    canvas.style.width = `${this.width}px`;
    canvas.style.height = `${this.height}px`;
  }

  public render(state: EditorState) {
    this.clear(0, 0, this.width, this.height);
    this.renderNode(state.document);
    this.renderCursor(state.cursor);
  }

  private renderCursor(cursor: Cursor) {
    this.drawRect(50 + cursor.offset * 8.6, 50, 10, 30, 'white');
  }

  private renderNode(node: Node) {
    switch (node.type) {
      case 'root':
        this.drawRect(0, 0, this.width, this.height, 'black');
        break;
      case 'text':
        this.drawText(
          node.text,
          50,
          50 + 1 * node.fontSize + 18,
          node.fontColor,
          node.fontFamily,
          node.fontSize,
        );
        break;
    }
    if ('children' in node) {
      node.children.map((childNode) => this.renderNode(childNode));
    }
  }

  private clear(x: number, y: number, width: number, height: number): void {
    this.ctx.clearRect(x, y, width, height);
  }

  private drawText(
    text: string,
    x: number,
    y: number,
    color: string,
    fontFamily: string,
    fontSize: number,
  ): void {
    this.ctx.font = `${fontSize}px ${fontFamily}`;
    this.ctx.fillStyle = color;
    this.ctx.fillText(text, x, y);
  }

  private drawRect(
    x: number,
    y: number,
    width: number,
    height: number,
    color: string,
  ): void {
    this.ctx.fillStyle = color;
    this.ctx.fillRect(x, y, width, height);
  }
}
