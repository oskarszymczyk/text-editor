export class CanvasCtx {
  constructor(private ctx: CanvasRenderingContext2D) {}

  clear(x: number, y: number, width: number, height: number): void {
    this.ctx.clearRect(x, y, width, height);
  }

  getTextWidth(text: string): number {
    return this.ctx.measureText(text).width;
  }

  drawText(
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

  drawRect(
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
