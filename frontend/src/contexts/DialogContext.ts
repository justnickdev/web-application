import { createContext, type ReactNode } from "react";

interface DialogAPI {
  open: (node: ReactNode) => void;
  close: () => void;
}

export const DialogContext = createContext<DialogAPI | null>(null);
