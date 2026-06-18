import type { RootNode } from '../../node/node';
import { BaseBehavior, type Behavior } from './behavior';

export class RootBehavior extends BaseBehavior<RootNode> implements Behavior {
  onClick(): void {
    this.node.view.color = this.node.view.color === 'red' ? 'blue' : 'red';
    this.nodeTree.notifyTreeUpdate();
  }

  onKeydown(key: string): void {
    if (key.length === 1) {
      this.node.children.textRows[this.node.state.currentRowIndex].view.text +=
        key;
      this.nodeTree.notifyTreeUpdate();
      return;
    }

    if (key === 'Enter') {
      const newRow = this.nodeTree.buildTextRow(
        ++this.node.state.currentRowIndex,
      );
      this.node.children.textRows.push(newRow);
      this.nodeTree.notifyTreeUpdate();
      return;
    }
  }
}
