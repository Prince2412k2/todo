import type { CardType, ColumnType } from "@/types"
import React, { useContext, useState } from "react";
import type { JSX } from "react";
import Card from "./Card";
import DropIndicator from "./DropIndicator";
import AddCard from "./AddCard";
import { CardsContext } from "@/constants/context";



const Column = ({ title, headingColor, column }: ColumnType): JSX.Element => {
  const [active, setActive] = useState<boolean>(false);
  const cardsContext = useContext(CardsContext);

  if (!cardsContext) {
    throw new Error("CardsContext and DragContext must be used within a their respective Providers");
  }
  const [cards, setCards] = cardsContext;

  const handleDragStart = (e:  React.MouseEvent | React.TouchEvent | React.PointerEvent, card: CardType): void => {
    const dragEvent = e as unknown as React.DragEvent;
    dragEvent.dataTransfer.setData("cardId", card.id)
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    highlightIndicator(e);
    setActive(true);
  }

  const highlightIndicator = (e: React.DragEvent) => {
    const indicators: Array<HTMLElement> = getIndicators();
    clearHighlights(indicators);
    const el = getNearestindicator(e, indicators);
    el.element.style.opacity = "1";
  };

  const clearHighlights = (els?: Array<HTMLElement>) => {
    const indicators: Array<HTMLElement> = els || getIndicators();
    indicators.forEach((i) => { i.style.opacity = "0" })
  }
  const getNearestindicator = (e: React.DragEvent, indicators: Array<HTMLElement>): { offset: number, element: HTMLElement } => {
    const DISTANCE_OFFSET = 50;
    const el = indicators.reduce(
      (closest, child) => {
        const box = child.getBoundingClientRect();
        const offset = e.clientY - (box.top + DISTANCE_OFFSET);
        if (offset < 0 && offset > closest.offset) {
          return { offset, element: child }
        } else { return closest }
      }, {
      offset: Number.NEGATIVE_INFINITY,
      element: indicators[indicators.length - 1]
    }
    );
    return el;
  };

  const getIndicators = (): Array<HTMLElement> => {
    return Array.from(document.querySelectorAll(`[data-column="${column}"`));
  }

  const handleDragLeave = () => {
    setActive(false);
    clearHighlights();
  }

  const handleDragEnd = (e: React.DragEvent) => {
    setActive(false);
    clearHighlights();

    const cardId = e.dataTransfer.getData("cardId");
    const indicators = getIndicators();
    const { element } = getNearestindicator(e, indicators);
    const before = element.dataset.before || "-1";

    if (before !== cardId) {
      let copy = [...cards];
      let cardToTransfer = copy.find((c: CardType) => c.id === cardId);
      if (!cardToTransfer) return;

      cardToTransfer = { ...cardToTransfer, column };
      copy = copy.filter((c) => c.id !== cardId);
      const moveToBack = before === "-1";

      if (moveToBack) {
        copy.push(cardToTransfer);
      } else {
        const insertAtIndex = copy.findIndex((el) => el.id === before);
        if (insertAtIndex == undefined) return;
        copy.splice(insertAtIndex, 0, cardToTransfer)
      }
      setCards(copy);
    }
  };




  const filteredCards = cards.filter((c: CardType) => c.column == column);
  return (
    <div className="w-56 shrink-0">
      <div className="mb-3 flex items-center justify-between">
        <h3 className={`font-medium ${headingColor}`}>
          {title}
        </h3>
        <span className="rounded text-sm text-neutral-400">
          {filteredCards.length}
        </span>
      </div>
      <div onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDragEnd}
        className={`h-full w-full rounded-xl  transition-colors ${!active ? "bg-neutral-800/0 " : "bg-neutral-800/50 "}`}>
        {filteredCards.map((c) => {
          return <Card handleDragStart={handleDragStart} key={c.id} {...c} />
        })}
        <DropIndicator beforeId="-1" column={column} />
        <AddCard column={column} setCards={setCards} />
      </div>
    </div >
  )
};
export default Column;
