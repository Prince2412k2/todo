import type { setCardsType } from "@/types"
import type { JSX } from "react/jsx-dev-runtime"
import { useState } from "react"
import { FaFire, FaTrash } from "react-icons/fa6"

const BurnBarrel = ({ setCards }: { setCards: setCardsType }): JSX.Element => {
  const [active, setActive] = useState<Boolean>(false)

  const handleDragOver = (e: React.DragEvent): void => {
    e.preventDefault();
    setActive(true);
  }
  const handleDragLeave = () => {
    setActive(false);
  }
  const handleDragEnd = (e: React.DragEvent) => {
    const cardId = e.dataTransfer.getData("cardId");
    setCards((pv) => pv.filter((c) => c.id !== cardId));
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
