import { DragDropProvider, type DragEndEvent } from "@dnd-kit/react";
import { SortableItem } from "../SortableItem";
import { type FC } from "react";
import { isSortable } from "@dnd-kit/react/sortable";
import { useAppDispatch } from "../../hooks/useAppDispatch";
import { deleteMove, renameMove, reorderMoves, type MoveObject } from "../../store/movesSlice";

interface SortableListProps {
  className?: string;
  moves: MoveObject[];
}

export const SortableList: FC<SortableListProps> = ({ className, moves }) => {
  const dispatch = useAppDispatch();

  const handleDragEnd = (event: DragEndEvent) => {
    if (event.canceled) {
      return;
    }

    const { source } = event.operation;

    if (isSortable(source)) {
      dispatch(reorderMoves({ from: source.initialIndex, to: source.index }));
    }
  };

  return (
    <DragDropProvider onDragEnd={handleDragEnd}>
      <ul className={`flex flex-col gap-1 ${className ? ` ${className}` : ""}`}>
        {moves.map((item, index) => (
          <SortableItem
            key={item.id}
            id={item.id}
            index={index}
            text={item.text}
            onChange={(value) => dispatch(renameMove({ index, newName: value }))}
            onDelete={() => dispatch(deleteMove({ index }))}
          />
        ))}
      </ul>
    </DragDropProvider>
  );
};
