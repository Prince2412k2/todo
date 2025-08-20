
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
}

export type DragEvent = React.DragEvent;

export type HandleDragStartType = (e: React.DragEvent, card: CardType) => void;

export type CardProp = CardType & { handleDragStart: HandleDragStartType; };


