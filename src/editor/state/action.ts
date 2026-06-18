export interface BaseAction {
  type: string;
}

export interface InsertCharAction extends BaseAction {
  type: 'insertChar';
  char: string;
}

export interface MoveCursorAction extends BaseAction {
  type: 'moveCursor';
  offset: number;
}

export type Action = InsertCharAction | MoveCursorAction;
