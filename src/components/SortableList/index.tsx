import { DragDropProvider } from "@dnd-kit/react";
import { useAppSelector } from "../../hooks/useAppSelector";
import { SortableItem } from "../SortableItem";
import type { FC } from "react";

interface SortableListProps {
  className?: string;
}

export const SortableList: FC<SortableListProps> = ({ className }) => {
  const moves = useAppSelector((state) => state.moves);

  return (
    <DragDropProvider>
      <ul className={`flex flex-col gap-1${className ? ` ${className}` : ""}`}>
        {moves.map((item, index) => (
          <SortableItem key={item.id} id={item.id} index={index} text={item.text} />
        ))}
      </ul>
    </DragDropProvider>
  );
};
