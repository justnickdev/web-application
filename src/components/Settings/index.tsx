import { useDialog } from "../../hooks/useDialog";
import { Button } from "../Button";
import CloseIcon from "../../assets/icons/cross.svg?react";
import { SortableList } from "../SortableList";
import { useAppDispatch } from "../../hooks/useAppDispatch";
import { addMove } from "../../store/movesSlice";

export const Settings = () => {
  const { close } = useDialog();
  const dispatch = useAppDispatch();

  return (
    <div className="fixed bg-white left-1/2 top-1/2 -translate-1/2 rounded-lg w-100 border-2 border-gray-300 p-5 shadow-gray-300 shadow-[0_8px]">
      <h2 className="block font-bold text-2xl mb-5">Settings</h2>
      <p className="mb-5">some kind of description</p>
      <SortableList className="mb-6" />
      <div className="flex justify-between">
        <Button color="#649eff" onClick={() => dispatch(addMove())}>
          Add Step
        </Button>
        <Button color="#2bdb56" onClick={() => close()}>
          Done
        </Button>
      </div>
      <button className="absolute right-3 top-3 cursor-pointer" onClick={() => close()}>
        <CloseIcon width={16} height={16} />
      </button>
    </div>
  );
};
