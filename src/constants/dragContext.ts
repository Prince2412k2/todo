import { createContext } from 'react';
import type { CardType } from '@/types';

export const DragContext = createContext<[CardType | null, (card: CardType | null) => void] | null>(null);
