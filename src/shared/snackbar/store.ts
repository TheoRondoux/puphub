export type SnackTone = 'success' | 'info' | 'warning' | 'error';

export interface Snack {
  id: number;
  tone: SnackTone;
  text: string;
  action?: { label: string; run: () => void };
}

let snacks: Snack[] = [];
let nextId = 1;
const listeners = new Set<() => void>();

function set(next: Snack[]) {
  snacks = next;
  listeners.forEach((listener) => listener());
}

export const dismissSnack = (id: number) => set(snacks.filter((snack) => snack.id !== id));

/** Shows a message at the bottom of the screen; the same text is never shown twice at once. Returns its id. */
export function showSnack(snack: Omit<Snack, 'id'>) {
  const id = nextId++;
  set([...snacks.filter((other) => other.text !== snack.text), { ...snack, id }].slice(-3));
  return id;
}

export const subscribeSnacks = (listener: () => void) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
};

export const getSnacks = () => snacks;
