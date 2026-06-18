export type BaseNodeState = Record<string, unknown>;

export interface RootState extends BaseNodeState {
  currentRowIndex: number;
}
