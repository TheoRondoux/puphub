import { createContext, useContext } from 'react';
import type { Puppy } from '@/api/puppy/types';

export const PuppyContext = createContext<Puppy | null>(null);

/** The puppy of the signed-in account, guaranteed by PuppyGate. */
export function usePuppy() {
  const puppy = useContext(PuppyContext);
  if (!puppy) throw new Error('usePuppy must be used inside PuppyGate');
  return puppy;
}

export const usePuppyId = () => usePuppy().id;
