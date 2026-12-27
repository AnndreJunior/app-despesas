import { app } from "#/app";
import { env } from "#/config/env";

const server = app.listen(env.PORT, () =>
  console.log(`Servidor ouvindo na porta ${env.PORT}`),
);

async function shutdown(signal: NodeJS.Signals) {
  console.log(`Sinal ${signal} recebido. Servidor encerrando...`);
  try {
    await new Promise<void>((resolve, reject) => {
      server.close((err) => {
        if (err) reject(err);
        else resolve();
      });
    });

    process.exit(0);
  } catch (err) {
    console.log(err);
    process.exit(1);
  }
}

process.on("SIGTERM", (signal) => void shutdown(signal));
process.on("SIGINT", (signal) => void shutdown(signal));
