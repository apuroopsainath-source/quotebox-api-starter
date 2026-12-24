
export type Config = { port: number };

export function loadConfig(env: Record<string, string | undefined>): Config {
  const rawPort = env.PORT;

  if (!rawPort || !rawPort.trim()) {
    throw new Error("PORT is required");
  }

  const port = Number(rawPort);

  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("PORT must be a whole number between 1 and 65535");
  }

  return { port };
}
