import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import fs from "node:fs/promises";
import path from "node:path";
import { apiRouter } from "./routes/api.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app = express();
const port = Number(process.env.PORT ?? 4000);

await fs.mkdir(path.resolve(process.cwd(), "screenshots"), { recursive: true });

app.use(helmet());
app.use(cors({ origin: process.env.FRONTEND_URL ?? "http://localhost:3000" }));
app.use(express.json({ limit: "10mb" }));
app.use(morgan("dev"));
app.use("/screenshots", express.static(path.resolve(process.cwd(), "screenshots")));
app.use(apiRouter);
app.use(errorHandler);

app.listen(port, () => {
  console.log(`AI testing backend listening on http://localhost:${port}`);
});
