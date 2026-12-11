import cors from "cors";
import express from "express";
import { errorHandler } from "./middlewares/errorHandler.js";
import { notFound } from "./middlewares/notFound.js";
import healthRouter from "./routes/health.routes.js";
import organizationsRouter from "./routes/organizations.routes.js";

const app = express();

// Общее для всех запросов
app.use(express.json());
app.use(cors({ origin: "http://localhost:5500" }));

// Маршруты по ресурсам
app.use("/api/organizations", organizationsRouter);
app.use("/", healthRouter);

// ВРЕМЕННО: старые обработчики services и masters из занятия 10.
// Перенести по слоям в домашнем задании.
// В самом конце: «не найдено» и обработка ошибок
app.use(notFound);
app.use(errorHandler);

export default app;
