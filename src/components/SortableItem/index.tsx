import { useSortable } from "@dnd-kit/react/sortable";
import { useState, type FC } from "react";
import DragHandleIcon from "../../assets/icons/drag-handle.svg?react";

interface SortableItemProps {
  id: number;
  index: number;
  text: string;
  onChange?: (value: string) => void;
}

export const SortableItem: FC<SortableItemProps> = ({ id, index, text, onChange }) => {
  const [value, setValue] = useState<string>(text);
  const { ref } = useSortable({ id, index });

  return (
    <li
      className="flex flex-row gap-4 items-center border-blue-200 bg-blue-100 border-2 p-2 rounded-lg pointer-events-none"
      ref={ref}
    >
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
    </li>
  );
};
