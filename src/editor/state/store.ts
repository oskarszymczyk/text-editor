import { Observers } from '../../utils/observers';
import type { Action } from './action';
import type { Cursor } from './models/cursor';
import type { DocumentNode } from './models/document';

export interface EditorState {
  document: DocumentNode;
  cursor: Cursor;
}

export class Store {
  public stateChangeObservers: Observers = new Observers();

  private state: EditorState = this.createInitialState();

  public getState() {
    return this.state;
  }

  public getCursor() {
    return this.state.cursor;
  }

  public getDocument() {
    return this.state.document;
  }

  public onStateChanged(cb: (newState: EditorState) => void) {
    return this.stateChangeObservers.add(() => cb(this.state));
  }

  public dispatch(action: Action) {
    switch (action.type) {
      case 'insertChar': {
        const { cursor, document } = this.state;
        const textRowNode = document.children.at(0)!;
        const left = textRowNode.text.slice(0, cursor.offset);
        const right = textRowNode.text.slice(cursor.offset);
        textRowNode.text = left + action.char + right;
        cursor.offset++;
        break;
      }
      case 'moveCursor': {
        const { cursor } = this.state;
        cursor.offset = action.offset;
        break;
      }
    }
    console.log(this.state);
    this.stateChangeObservers.notify();
  }

  private createInitialState(): EditorState {
    return {
      cursor: {
        offset: 0,
      },
      document: {
        type: 'root',
        children: [
          {
            type: 'text',
            text: '',
            fontSize: 16,
            fontFamily: 'Arial',
            fontColor: 'white',
          },
        ],
      },
    };
  }
}
