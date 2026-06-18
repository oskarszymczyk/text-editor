import type { TextRowView } from '../../node/node-view';
import { Renderer } from './renderer';

export class TextRowRenderer extends Renderer<TextRowView> {
  render(): void {
    this.canvasCtx.drawText(
      this.props.text,
      this.props.x,
      this.props.y,
      this.props.fontColor,
      this.props.fontFamily,
      this.props.fontSize,
    );
  }

  isInBounds(x: number, y: number): boolean {
    const xValid =
      x >= this.props.x && x <= this.canvasCtx.getTextWidth(this.props.text);
    const yValid = y >= this.props.y && y <= this.props.fontSize;
    return xValid && yValid;
  }
}
