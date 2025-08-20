import type { JSX } from "react/jsx-dev-runtime"
import { useContext, useState } from "react"
import { FaFire, FaTrash } from "react-icons/fa6"

import type { CardType } from "@/types"
import { CardsContext } from "@/constants/context"

const BurnBarrel = (): JSX.Element => {

  const context = useContext(CardsContext);

  if (!context) {
    throw new Error("CardsContext must be used within a CardsProvider");
  }
  const setCards = context[1];
  const [active, setActive] = useState<boolean>(false)

  const handleDragOver = (e: React.DragEvent): void => {
    e.preventDefault();
    setActive(true);
  }
  const handleDragLeave = () => {
    setActive(false);
  }
  const handleDragEnd = (e: React.DragEvent) => {
    const cardId = e.dataTransfer.getData("cardId");
    setCards((pv: Array<CardType>) => pv.filter((c: CardType) => c.id !== cardId));
    setActive(false)
  }
  return (
    <div
      onDrop={handleDragEnd}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      className={`
      mt-10 grid h-56 w-56 shrink-0 place-content-center rounded border text-3xl 
      ${active
          ? "border-red-800 bg-red-800/20 text-red-500"
          : " border-neutral-500 bg-neutral-500/20 text-neutral-500"}`
      }>
      {active ? <FaFire className="animate-bounce" /> : <FaTrash />}
    </div>
  );

}

export default BurnBarrel;
