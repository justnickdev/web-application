# Web Game

This is a simple Web game Where you can:
- Play againt computer
- configure your game to your taste
- asking questions with AI

## Running

If you want to run the server, you can use [Docker](https://www.docker.com/products/docker-desktop/) for getting started. Before running, you need to have an environment variable `GEMINI_API_KEY`, You can get it in [Google AI Studio](https://aistudio.google.com/). The project uses Gemini 3.5 flash lite.

then type the following command:

```bash
docker compose up --build
```

It will build `frontend` and `backend` containers for you and run it.
