// перехватывает все ошибки из контроллеров и формирует правильный JSON-ответ со статусом

import { NotFoundError, ValidationError, ConflictError } from "../errors/errors.js";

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

  console.error(err);
  res.status(500).json({ message: "Внутренняя ошибка сервера" });
}
