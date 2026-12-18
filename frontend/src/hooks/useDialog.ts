import { useContext } from "react";
import { DialogContext } from "../contexts/DialogContext";

export const useDialog = () => {
  const provider = useContext(DialogContext);

  if (!provider) {
    throw new Error("You didn't connect DialogProvider to your app");
  }

  return provider;
};
