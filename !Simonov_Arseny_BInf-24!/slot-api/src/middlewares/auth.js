import jwt from "jsonwebtoken";
import { ForbiddenError, UnauthorizedError } from "../errors/errors.js";

export function authenticate(req, res, next) {
  const header = req.get("Authorization");
  const match = header?.match(/^Bearer\s+(.+)$/i);
  if (!match) {
    return next(new UnauthorizedError("Требуется вход в систему"));
  }

  try {
    if (!process.env.JWT_SECRET) {
      throw new Error("Не задана переменная окружения JWT_SECRET");
    }
    const payload = jwt.verify(match[1], process.env.JWT_SECRET);
    const id = Number(payload.sub);
    if (
      !Number.isInteger(id) ||
      id < 1 ||
      !["CLIENT", "ORG_ADMIN"].includes(payload.role)
    ) {
      throw new UnauthorizedError("Недействительный токен");
    }
    req.user = {
      id,
      role: payload.role,
      orgId: payload.orgId ?? null,
    };
    return next();
  } catch (error) {
    if (error instanceof UnauthorizedError) return next(error);
    if (
      error.name === "JsonWebTokenError" ||
      error.name === "TokenExpiredError"
    ) {
      return next(new UnauthorizedError("Токен недействителен или просрочен"));
    }
    return next(error);
  }
}

export function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return next(new ForbiddenError("Недостаточно прав для этой операции"));
    }
    return next();
  };
}