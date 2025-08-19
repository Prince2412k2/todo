import { useEffect, useState } from "react";
import type { JSX } from "react";
import type { CardType } from "@/types";
import Column from "./Column";
import BurnBarrel from "./BurnBarrel";
import { DEAFULT_CARDS } from "@/constants/default"

const Board = (): JSX.Element => {
  const [cards, setCards] = useState<Array<CardType>>([]);
  const [hasChecked, setHasChecked] = useState<Boolean>(false)

  useEffect(() => {
    hasChecked && localStorage.setItem("cards", JSON.stringify(cards));
  }, [cards]
  );

  useEffect(() => {
    const cardData = localStorage.getItem("cards");
    setCards(cardData ? JSON.parse(cardData) : DEAFULT_CARDS);
    setHasChecked(true);
  }, [])


  return (
    <div className="flex h-full w-full gap-3 overflow-scroll p-12">
      <Column
        title="BackLog"
        column="backlog"
        headingColor="text-neutral-500"
        cards={cards}
        setCards={setCards}
      />
      <Column
        title="TODO"
        column="todo"
        headingColor="text-yellow-200"
        cards={cards}
        setCards={setCards}
      />
      <Column
        title="In Progress"
        column="doing"
        headingColor="text-blue-200"
        cards={cards}
        setCards={setCards}
      />
      <Column
        title="Complete"
        column="done"
        headingColor="text-emerald-200"
        cards={cards}
        setCards={setCards}
      />
      <BurnBarrel setCards={setCards} />
    </div>
  );
}

export default Board;
