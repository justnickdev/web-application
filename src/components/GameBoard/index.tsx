import type { FC } from "react";
import type { MoveObject } from "../../store/movesSlice";

export type GameResult = "win" | "lose" | "draw";

export interface GameRound {
  playerMove: MoveObject;
  computerMove: MoveObject;
  result: GameResult;
}

interface GameBoardProps {
  round: GameRound | null;
}

export const GameBoard: FC<GameBoardProps> = ({ round }) => {
  return (
    <>
      <div
        className={`border-2 border-blue-500 border-dashed rounded-lg flex flex-col justify-center items-center w-42.5 h-60 ${round && "border-solid bg-white"}`}
      >
        {round?.playerMove.text}
      </div>
      <div className="border-2 border-blue-500 rounded-lg flex flex-col justify-center items-center bg-white w-42.5 h-60">
        {round?.computerMove.text ?? "?"}
      </div>
    </>
  );
};
