import { useDialog } from "../../hooks/useDialog";
import { Button } from "../Button";
import CloseIcon from "../../assets/icons/cross.svg?react";

export const Settings = () => {
  const { close } = useDialog();

  return (
    <div className="fixed bg-white left-1/2 top-1/2 -translate-1/2 rounded-lg w-100 p-5">
      <h2 className="block font-bold text-2xl mb-5">Settings</h2>
      <p className="mb-5">some kind of description</p>
      <div className="flex justify-between">
        <Button color="#649eff">Add Step</Button>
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
