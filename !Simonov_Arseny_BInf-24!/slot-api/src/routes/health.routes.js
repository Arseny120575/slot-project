// обрабатывает запросы проверки работоспособности сервера

import { Router } from "express";

const router = Router();

// Префикс /api/organizations задан в app.js
router.get("/health", (_, res) => {
  res.json({ status: "ok" });
});

export default router;
