import postgres from "postgres";

/**
 * One shared postgres client per server instance. Short idle_timeout closes
 * idle connections so the Neon compute can autosuspend when nobody is using
 * the app.
 */
const globalForDb = globalThis as unknown as {
  __beddaPgClient?: ReturnType<typeof postgres>;
};

export const sharedClient =
  globalForDb.__beddaPgClient ??
  postgres(process.env.POSTGRES_URL ?? "", {
    max: 1,
    idle_timeout: 20,
    connect_timeout: 10,
  });

globalForDb.__beddaPgClient = sharedClient;
