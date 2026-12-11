import cors from "cors";
import express from "express";
import { errorHandler } from "./middlewares/errorHandler.js";
import { notFound } from "./middlewares/notFound.js";
import healthRouter from "./routes/health.routes.js";

// ДЛЯ ОРГАНИЗАЦИЙ
import organizationsRouter from "./routes/organizations.routes.js";

// ДЛЯ СВЯЗЕЙ
import masterServicesRouter from "./routes/master_services.routes.js";

import mastersRouter from './routes/masters.routes.js';
import servicesRouter from './routes/services.routes.js';

// ДЛЯ БРОНИРОВАНИЯ
import bookingsRouter from './routes/bookings.routes.js';

import { pool } from "./data/db.js";

const app = express();

// Общее для всех запросов
app.use(express.json());
app.use(cors({ origin: process.env.FRONTEND_ORIGIN || "http://localhost:5173" }));

// Маршруты по ресурсам
// ДЛЯ ОРГАНИЗАЦИЙ
app.use('/api/organizations', organizationsRouter);

app.use('/api/masters', mastersRouter);
app.use('/api/services', servicesRouter);

// ДЛЯ СВЯЗЕЙ
app.use("/api/master_services", masterServicesRouter);

// ДЛЯ БРОНИРОВАНИЯ
app.use('/api', bookingsRouter);

app.use("/", healthRouter);

// В самом конце: не найдено и обработка ошибок
app.use(notFound);
app.use(errorHandler);

// Проверка подключения к БД
const startServer = async () => {
  try {
    await pool.query("SELECT 1");
    console.log("Подключение к БД успешно");
  } catch (err) {
    console.error("Ошибка подключения к БД", err);
    process.exit(1);
  }
};

startServer();

export default app;