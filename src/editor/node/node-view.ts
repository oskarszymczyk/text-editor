export interface BaseNodeView {
  type: string;
  x: number;
  y: number;
}

export interface RectangleView extends BaseNodeView {
  type: 'rectangle';
  width: number;
  height: number;
  color: string;
}

export interface TextRowView extends BaseNodeView {
  type: 'text';
  text: string;
  fontFamily: string;
  fontColor: string;
  fontSize: number;
}

export type NodeView = TextRowView | RectangleView;
