import type { BaseNodeState, RootState } from './node-state';
import type { BaseNodeView, RectangleView, TextRowView } from './node-view';

export interface BaseNode {
  type: string;
  view: BaseNodeView;
  state: BaseNodeState;
}

export interface RootNode extends BaseNode {
  type: 'root';
  view: RectangleView;
  state: RootState;
  children: {
    textRows: TextRowNode[];
  };
}

export interface RectangleNode extends BaseNode {
  type: 'rectangle';
  view: RectangleView;
}

export interface TextRowNode extends BaseNode {
  type: 'text';
  view: TextRowView;
}

export type Node = TextRowNode | RootNode | RectangleNode;
