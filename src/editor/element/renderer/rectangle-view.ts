import type { RectangleView } from '../../node/node-view';
import { Renderer } from './renderer';

export class RectangleRenderer extends Renderer<RectangleView> {
  render(): void {
    this.canvasCtx.drawRect(
      this.props.x,
      this.props.y,
      this.props.width,
      this.props.height,
      this.props.color,
    );
  }

  isInBounds(x: number, y: number): boolean {
    const xValid = x >= this.props.x && x <= this.props.width;
    const yValid = y >= this.props.y && y <= this.props.height;
    return xValid && yValid;
  }
}
