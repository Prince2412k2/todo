import { motion } from "framer-motion"
import type { CardProp, CardType } from "@/types"
import DropIndicator from "./DropIndicator"
import type { JSX } from "react/jsx-dev-runtime"

const Card = ({ title, id, column, handleDragStart }: CardProp): JSX.Element => {
  const cardDetailProp: CardType = { title, id, column }
  return (
    <>
      <DropIndicator beforeId={id} column={column} />
      <motion.div
        layout
        layoutId={id}
        draggable="true"
        onDragStart={(e: any) => handleDragStart(e, cardDetailProp)}
        className="cursor-grab rounded border border-neutral-700 bg-neutral-800 p-3 active:cursor-grabbing">
        <p className="text-sm text-neutral-100">
          {title}
        </p>
      </motion.div >
    </>
  )
}

export default Card;
