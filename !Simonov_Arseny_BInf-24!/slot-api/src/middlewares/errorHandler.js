// перехватывает все ошибки из контроллеров и формирует правильный JSON-ответ со статусом

import {
  NotFoundError,
  ValidationError,
  ConflictError,
  UnauthorizedError,
  ForbiddenError,
} from "../errors/errors.js";

// Четыре аргумента - так Express понимает, что это обработчик ошибок
export function errorHandler(err, req, res, next) {
  if (err instanceof NotFoundError) {
    return res.status(404).json({ message: err.message });
  }

  if (err instanceof ValidationError) {
    return res.status(400).json({ message: err.message });
  }

  // Новая для гонки
  if (err instanceof ConflictError) {
    return res.status(409).json({ message: err.message });
  }

  // 401 — не подтверждена личность
  if (err instanceof UnauthorizedError) {
    return res.status(401).json({ message: err.message });
  }

  // 403 — личность подтверждена, но операция запрещена
  if (err instanceof ForbiddenError) {
    return res.status(403).json({ message: err.message });
  }

  console.error(err);
  res.status(500).json({ message: "Внутренняя ошибка сервера" });
}