export function createSignal() {
  const listeners = [];

  return {
    subscribe(listener) {
      listeners.push(listener);
    },

    emit(...values) {
      listeners.forEach((listener) => listener(...values));
    },
  };
}
