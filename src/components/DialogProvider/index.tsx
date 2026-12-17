import { useRef, useState, type FC, type ReactNode } from "react";
import { DialogContext } from "../../contexts/DialogContext";

interface DialogProps {
  children: ReactNode;
}

export const DialogProvider: FC<DialogProps> = ({ children }) => {
  const ref = useRef<HTMLDialogElement>(null);
  const [value, setValue] = useState<ReactNode>(null);

  const open = (node: ReactNode) => {
    if (!ref.current) {
      return;
    }

    ref.current.showModal();
    setValue(node);
  };

  const close = () => {
    if (!ref.current) {
      return;
    }

    ref.current.close();
    setValue(null);
  };

  return (
    <DialogContext.Provider value={{ open, close }}>
      {children}
      <dialog className="backdrop:bg-black/40" ref={ref} open={value !== null}>
        {value}
      </dialog>
    </DialogContext.Provider>
  );
};
