import { initRoutes } from "./routes/index.route.ts";
import express from "express";

const app = express();

app.use(express.json());

initRoutes(app)

export default app;