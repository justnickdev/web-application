import type { CSSProperties, FC, MouseEventHandler, ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  color?: string;
  textColor?: string;
  onClick?: MouseEventHandler;
  type?: "submit" | "reset" | "button";
  disabled?: boolean;
}

const style = `
  bg-[var(--button-color)] p-[10px_20px] rounded-lg shadow-[0_5px_0_var(--button-color-dark)]
  border-2 border-[var(--button-color-dark)]
  font-bold
  cursor-pointer
  hover:-translate-y-[2px] hover:shadow-[0_7px_0_var(--button-color-dark)]
  active:translate-y-[5px] active:shadow-[0_0_0_var(--button-color-dark)]
  transition duration-200 ease-out`;

export const Button: FC<ButtonProps> = ({ children, color, textColor, onClick, type, disabled }) => {
  const styleVars = {
    "--button-color": color ?? "green",
    "--button-color-dark": "color-mix(in srgb, var(--button-color), black 20%)",
    color: textColor,
  };

  return (
    <button disabled={disabled} type={type} style={styleVars as CSSProperties} className={`${style}`} onClick={onClick}>
      {children}
    </button>
  );
};
