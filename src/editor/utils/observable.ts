export class Observation {
  #observers = new Set<() => void>();

  add(cb: () => void) {
    this.#observers.add(cb);
    return () => this.#observers.delete(cb);
  }

  notify() {
    for (const o of this.#observers) {
      o();
    }
  }
}
