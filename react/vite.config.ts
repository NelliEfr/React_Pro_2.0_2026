import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  process.env = { ...process.env, ...loadEnv(mode, process.cwd()) };

  return {
    plugins: [react(), virtualEnvJsPlugin()],
  };
});

const virtualEnvJsPlugin = (): Plugin => ({
  name: "virtualEnvJs",
  configureServer(server) {
    const envVars = Object.entries(process.env).reduce<Record<string, string>>(
      (acc, [key, value]) => {
        if (key.startsWith("VITE_APP_") && value) {
          acc[key] = value;
        }

        return acc;
      },
      {},
    );

    server.middlewares.use((req, res, next) => {
      if (req.url?.startsWith("/env.js")) {
        const contentOfEnvJs = `window.projectVars = ${JSON.stringify(
          envVars,
          null,
          2,
        )}`;
        res.setHeader("Content-Type", "application/javascript");
        res.setHeader("Cache-Control", "no-cache");
        res.statusCode = 200;
        res.end(contentOfEnvJs);
        return;
      }

      next();
    });
  },
});
