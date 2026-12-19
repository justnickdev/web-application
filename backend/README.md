# Backend

This is backend for a web application. This application only has one request to ask questions with ai.

## Environment Variables

There's the following environment variables that backend has:

- GEMINI_API_KEY
- PORT
- FRONTEND_URL

`GEMINI_API_KEY` is required to be used. You can get it in [Google AI Studio](https://aistudio.google.com/). The project uses Gemini 3.5 flash lite model.

`PORT` is optional. If it's ommited, backend will use `3000`.

`FRONTEND_URL` is used for CORS.

## Requests

To interact with the server, you have the following endpoints:

- `GET /`
- `POST /ask/`

`GET /` request just returns `Hello, World!`.

`POST /ask/` allows you to interact with AI. request format has to be json and you need to use the following payload:

```json
{
  "message": "your question",
  "context": ["Rock", "Paper", "Scissors"]
}
```

`"message"` is a question for the bot. `"context"` is a context about the list of moves you have in frontend.
