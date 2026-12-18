import type { FC } from "react";

interface CardProps {
  text: string;
}

export const Card: FC<CardProps> = ({ text }) => {
  return (
    <div className="border-2 border-blue-400 rounded-lg flex flex-col justify-center items-center bg-white w-29.5 h-42">
      {text}
    </div>
  );
};
