import "dotenv/config";

function requireEnv(key: string): string {
  const env = process.env[key];

  if (env === undefined || env === "") {
    throw new Error(`the envrironment variable ${key} is not defined`);
  }

  return env;
}

export const GEMINI_API_KEY = requireEnv("GEMINI_API_KEY");
