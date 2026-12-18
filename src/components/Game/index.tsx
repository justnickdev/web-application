import { useState } from "react";
import { useAppSelector } from "../../hooks/useAppSelector";
import { Card } from "../Card";
import { Container } from "../Container";
import { Button } from "../Button";
import { GameBoard, type GameRound, type GameResult } from "../GameBoard";
import { generateHmac, generateKey } from "../../utils/hmac";
import type { MoveObject } from "../../store/movesSlice";

const getGameResult = (playerIndex: number, computerIndex: number, totalMoves: number): GameResult => {
  if (playerIndex === computerIndex) {
    return "draw";
  }

  return (playerIndex - computerIndex + totalMoves) % totalMoves <= Math.floor(totalMoves / 2) ? "lose" : "win";
};

function rand(max: number) {
  return Math.floor(Math.random() * max);
}

function createMessage(moves: MoveObject[]) {
  const index = rand(moves.length);
  const key = generateKey();

  return { index, key, hmac: generateHmac(key, moves[index].text) };
}

export const Game = () => {
  const data = useAppSelector((state) => state.moves);
  const [round, setRound] = useState<GameRound | null>(null);

  const [computerMessage, setComputerMessage] = useState(createMessage(data));

  const handleMoveSelect = (playerIndex: number) => {
    if (data.length < 3 || data.length % 2 === 0) return;

    setRound({
      playerMove: data[playerIndex],
      computerMove: data[computerMessage.index],
      result: getGameResult(playerIndex, computerMessage.index, data.length),
    });
  };

  const resultText = {
    win: "You win!",
    lose: "You lose!",
    draw: "Draw!",
  };

  const resultColor = {
    win: "text-green-600",
    lose: "text-red-600",
    draw: "text-gray-600",
  };

  return (
    <Container>
      <section className="pt-4">
        <div className="mb-4 py-10 flex justify-around items-center border-2 border-blue-300 rounded-lg">
          <GameBoard round={round} />
        </div>
        {computerMessage && (
          <div className="mb-4 text-xs font-mono break-all text-gray-500 text-center">
            <div>HMAC-SHA3_256: {computerMessage.hmac}</div>
            {round && (
              <>
                <div>Key: {computerMessage.key}</div>
                <div>Message: {round.computerMove.text}</div>
                <div>
                  {generateHmac(computerMessage.key, round.computerMove.text) === computerMessage.hmac &&
                    "Computer didn't cheat"}
                </div>
              </>
            )}
          </div>
        )}
        {round && (
          <div className="text-center mb-6">
            <h2 className={`text-2xl font-bold ${resultColor[round.result]}`}>{resultText[round.result]}</h2>
          </div>
        )}

        <ul className="grid grid-cols-3 w-max mx-auto gap-6">
          {data.map((move, index) => (
            <li key={move.id}>
              <button disabled={round !== null} className="cursor-pointer" onClick={() => handleMoveSelect(index)}>
                <Card text={move.text} />
              </button>
            </li>
          ))}
        </ul>

        {round && (
          <div className="flex justify-center mt-6">
            <Button
              color="yellow"
              onClick={() => {
                setComputerMessage(createMessage(data));
                setRound(null);
              }}
            >
              Play again
            </Button>
          </div>
        )}
      </section>
    </Container>
  );
};
