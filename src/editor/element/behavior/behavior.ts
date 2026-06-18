import type { BaseNode } from '../../node/node';
import type { NodeTree } from '../../node/node-tree';

export interface Behavior {
  onClick?(x: number, y: number): void;
  onKeydown?(key: string): void;
}

export abstract class BaseBehavior<T extends BaseNode> {
  constructor(
    protected node: T,
    protected nodeTree: NodeTree,
  ) {}
}
