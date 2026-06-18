import type { Store } from '../state/store';

export class InputManager {
  constructor(
    private canvas: HTMLCanvasElement,
    private store: Store,
  ) {}

  public setupListeners() {
    const onKeydown = (e: KeyboardEvent) => this.onKeydown(e.key);
    window.addEventListener('keydown', onKeydown);

    const onClick = (e: MouseEvent) => this.onClick(e.offsetX, e.offsetY);
    this.canvas.addEventListener('click', onClick);

    return () => {
      window.removeEventListener('keydown', onKeydown);
      this.canvas.removeEventListener('click', onClick);
    };
  }

  private onKeydown(key: string) {
    console.log(key);
    if (key.length === 1) {
      this.store.dispatch({ type: 'insertChar', char: key });
      return;
    }
    switch (key) {
      case 'ArrowLeft':
        this.store.dispatch({
          type: 'moveCursor',
          offset: Math.max(this.store.getCursor().offset - 1, 0),
        });
        break;
      case 'ArrowRight':
        this.store.dispatch({
          type: 'moveCursor',
          offset: Math.min(
            this.store.getCursor().offset + 1,
            this.store.getDocument().children[0].text.length,
          ),
        });
        break;
    }
  }

  private onClick(x: number, y: number) {
    console.log(x, y);
  }
}
