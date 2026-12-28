import express, { type Express } from "express";
import helmet from "helmet";
import cors from "cors";
import pinoHttp from "pino-http";
import router from "./routes";
import { logger } from "./lib/logger";

const app: Express = express();

app.use(helmet());
app.use(
  pinoHttp({
    logger,
    serializers: {
      req(req) {
        return {
          id: req.id,
          method: req.method,
          url: req.url?.split("?")[0],
        };
      },
      res(res) {
        return {
          statusCode: res.statusCode,
        };
      },
    },
  }),
);
const allowedOrigins = new Set(["https://appliedpolicysystems.com", "https://www.appliedpolicysystems.com", ...(process.env.CORS_ALLOWED_ORIGINS ?? "").split(",").map((o) => o.trim()).filter(Boolean)]);
const isLoopbackOrigin = (origin: string): boolean => { try { const { protocol, hostname } = new URL(origin); return (protocol === "http:" || protocol === "https:") && (hostname === "localhost" || hostname === "127.0.0.1"); } catch { return false; } };
app.use(cors({ origin(origin, callback) { if (!origin || allowedOrigins.has(origin) || (process.env.NODE_ENV !== "production" && isLoopbackOrigin(origin))) { callback(null, true); return; } callback(null, false); } }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api", router);

export default app;
