import "dotenv/config";

function requireEnv(key: string): string {
  const env = process.env[key];

  if (env === undefined || env === "") {
    throw new Error(`the envrironment variable ${key} is not defined`);
  }

  return env;
}

function optionalEnv(key: string, defaultValue: string): string {
  const env = process.env[key];

  if (env === undefined || env === "") {
    return defaultValue;
  }

  return env;
}

export const GEMINI_API_KEY = requireEnv("GEMINI_API_KEY");
export const PORT = Number(optionalEnv("PORT", "3000"));
export const FRONTEND_URL = requireEnv("FRONTEND_URL");
