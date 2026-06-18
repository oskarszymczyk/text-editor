import { WIDTH, HEIGHT } from '../../const';
import { Observation } from '../utils/observable';
import type { RootNode, TextRowNode } from './node';

export class NodeTree {
  #root = this.buildRoot();
  #observation = new Observation();

  onTreeUpdated(cb: () => void) {
    return this.#observation.add(cb);
  }

  notifyTreeUpdate() {
    this.#observation.notify();
  }

  getRoot() {
    return this.#root;
  }

  buildTextRow(rowIndex: number): TextRowNode {
    return {
      type: 'text',
      state: {},
      view: {
        type: 'text',
        x: 50,
        y: 50 + rowIndex * 50 + 15,
        text: '',
        fontFamily: 'Fira Code',
        fontColor: 'white',
        fontSize: 48,
      },
    };
  }

  private buildRoot(): RootNode {
    return {
      type: 'root',
      state: {
        currentRowIndex: 0,
      },
      view: {
        type: 'rectangle',
        x: 0,
        y: 0,
        color: '#1d1e26',
        width: WIDTH,
        height: HEIGHT,
      },
      children: { textRows: [this.buildTextRow(0)] },
    };
  }
}
