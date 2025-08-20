import { createContext } from "react"
import type { CardType } from "@/types"

type CardsContextType = [CardType[], React.Dispatch<React.SetStateAction<CardType[]>>];

export const CardsContext = createContext<CardsContextType | undefined>(undefined);


