import { useSortable } from "@dnd-kit/react/sortable";
import { useState, type FC } from "react";
import DragHandleIcon from "../../assets/icons/drag-handle.svg?react";
import DeleteIcon from "../../assets/icons/trash-bin.svg?react";

interface SortableItemProps {
  id: number;
  index: number;
  text: string;
  onChange?: (value: string) => void;
  onDelete?: () => void;
}

export const SortableItem: FC<SortableItemProps> = ({ id, index, text, onChange, onDelete }) => {
  const [value, setValue] = useState<string>(text);
  const { ref } = useSortable({ id, index });

  return (
    <li
      className="flex flex-row gap-4 items-center justify-between border-blue-200 bg-blue-100 border-2 p-2 rounded-lg pointer-events-none"
      ref={ref}
    >
      <div className="flex gap-2">
        <DragHandleIcon className="pointer-events-auto cursor-grab" width={24} height={24} />
        <input
          className="pointer-events-auto"
          type="text"
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            onChange?.(e.target.value);
          }}
        />
      </div>
      <button className="pointer-events-auto cursor-pointer" onClick={onDelete}>
        <DeleteIcon className="pointer-events-auto" width={24} height={24} />
      </button>
    </li>
  );
};
