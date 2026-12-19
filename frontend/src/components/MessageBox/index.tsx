import { useMutation } from "@tanstack/react-query";
import { Button } from "../Button";
import { Container } from "../Container";
import { askAI } from "../../api/backend";
import { useAppSelector } from "../../hooks/useAppSelector";
import { useState } from "react";
import { queryClient } from "../../api/backend/queryClient";

export const MessageBox = () => {
  const moves = useAppSelector((state) => state.moves);
  const [text, setText] = useState<string>("");

  const mutation = useMutation(
    {
      mutationFn: (message: string) =>
        askAI(
          message,
          moves.map((move) => move.text),
        ),
    },
    queryClient,
  );

  return (
    <Container>
      <div className="flex flex-col justify-center items-center text-3xl">
        <h2 className="text-center mb-10">Ask AI your questions about the game</h2>
        <form
          className="flex gap-4 mb-10"
          onSubmit={(e) => {
            e.preventDefault();
            mutation.mutate(text);
          }}
        >
          <input
            disabled={mutation.isPending}
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="bg-white w-max rounded-lg"
            type="text"
          />
          <Button disabled={mutation.isPending} color="#0091F7" type="submit">
            Submit
          </Button>
        </form>
        <div className="border-2 rounded-lg bg-white w-full min-h-30">
          {mutation.isPending && "Thinking..."}
          {mutation.isError && "Something went wrong"}
          {mutation.data?.data.answer}
        </div>
      </div>
    </Container>
  );
};
