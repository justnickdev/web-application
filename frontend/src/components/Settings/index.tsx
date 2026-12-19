import { useDialog } from "../../hooks/useDialog";
import { Button } from "../Button";
import CloseIcon from "../../assets/icons/cross.svg?react";
import { SortableList } from "../SortableList";
import { useAppDispatch } from "../../hooks/useAppDispatch";
import { addMove, type MoveObject } from "../../store/movesSlice";
import { useAppSelector } from "../../hooks/useAppSelector";

function findError(moves: MoveObject[]): string | null {
  if (moves.length < 3) return "You have to get more than 2 elements";
  if (moves.length % 2 === 0) return "You need to have odd numbers of moves";

  return null;
}

export const Settings = () => {
  const { close } = useDialog();
  const moves = useAppSelector((state) => state.moves);
  const dispatch = useAppDispatch();

  const error = findError(moves);

  const handleClose = () => {
    if (error !== null) {
      return;
    }

    close();
  };

  return (
    <div className="fixed bg-white left-1/2 top-1/2 -translate-1/2 rounded-lg w-100 border-2 border-gray-300 p-5 shadow-gray-300 shadow-[0_8px]">
      <h2 className="block font-bold text-2xl mb-5">Settings</h2>
      <p className="mb-5">Order, delete, or add your moves</p>
      {error && <p className="mb-5 text-red-500">{error}</p>}
      <SortableList moves={moves} className="mb-6" />
      <div className="flex justify-between">
        <Button color="#649eff" onClick={() => dispatch(addMove())}>
          Add Step
        </Button>
        <Button color="#2bdb56" onClick={handleClose}>
          Done
        </Button>
      </div>
      <button className="absolute right-3 top-3 cursor-pointer" onClick={handleClose}>
        <CloseIcon width={16} height={16} />
      </button>
    </div>
  );
};
