import cors from "cors";
import express from "express";
import { pool } from "./data/db.js";
import { errorHandler } from "./middlewares/errorHandler.js";
import { notFound } from "./middlewares/notFound.js";
import authRouter from "./routes/auth.routes.js";
import bookingsRouter from "./routes/bookings.routes.js";
import healthRouter from "./routes/health.routes.js";
import masterServicesRouter from "./routes/master_services.routes.js";
import mastersRouter from "./routes/masters.routes.js";
import organizationsRouter from "./routes/organizations.routes.js";
import servicesRouter from "./routes/services.routes.js";

const app = express();

app.use(express.json());
app.use(
  cors({ origin: process.env.FRONTEND_ORIGIN || "http://localhost:5173" }),
);

// Публичный логин — ДО любых authenticate
app.use("/api/auth", authRouter);

app.use("/api/organizations", organizationsRouter);
app.use("/api/masters", mastersRouter);
app.use("/api/services", servicesRouter);
app.use("/api/master_services", masterServicesRouter);
app.use("/api", bookingsRouter);
app.use("/", healthRouter);

app.use(notFound);
app.use(errorHandler);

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