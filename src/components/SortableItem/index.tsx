import { useSortable } from "@dnd-kit/react/sortable";
import type { FC } from "react";
import DragHandleIcon from "../../assets/icons/drag-handle.svg?react";

interface SortableItemProps {
  id: number;
  index: number;
  text: string;
}

export const SortableItem: FC<SortableItemProps> = ({ id, index, text }) => {
  const { ref } = useSortable({ id, index });

  return (
    <li
      className="flex flex-row gap-4 items-center border-blue-200 bg-blue-100 border-2 p-2 rounded-lg pointer-events-none"
      ref={ref}
    >
      <DragHandleIcon className="pointer-events-auto cursor-grab" width={24} height={24} />
      <span>{text}</span>
    </li>
  );
};
