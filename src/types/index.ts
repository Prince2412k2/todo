
export type ColumnEnum = "backlog" | "todo" | "doing" | "done";
export type setCardsType = React.Dispatch<React.SetStateAction<Array<CardType>>>;
export type DropIndicatorType = {
  beforeId: string;
  column: ColumnEnum;
}

export type CardType = {
  title: string;
  id: string;
  column: ColumnEnum;
}

export type ColorProp = {
  bg: `bg-${string}`;
  border: `border-${string}`;
  placeHolder: `placeholder-${string}`;
  grad: string;
}


export type ColumnType = {
  title: string;
  headingColor: string;
  column: ColumnEnum;
  cards: Array<CardType>;
  setCards: setCardsType;
}

export type CardProp = CardType & { handleDragStart: Function; };


