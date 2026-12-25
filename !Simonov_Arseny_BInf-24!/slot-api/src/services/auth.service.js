import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import * as usersRepository from "../data/user.repository.js";
import { UnauthorizedError, ValidationError } from "../errors/errors.js";

export async function login(data) {
  if (
    !data ||
    typeof data.email !== "string" ||
    typeof data.password !== "string" ||
    !data.password
  ) {
    throw new ValidationError("Укажите email и пароль");
  }

  const email = data.email.trim().toLowerCase();
  const user = await usersRepository.findByEmail(email);

  const passwordMatches =
    user && (await bcrypt.compare(data.password, user.passwordHash));
  if (!passwordMatches) {
    throw new UnauthorizedError("Неверный email или пароль");
  }

  if (!process.env.JWT_SECRET) {
    throw new Error("Не задана переменная окружения JWT_SECRET");
  }

  const token = jwt.sign(
    { role: user.role, orgId: user.orgId },
    process.env.JWT_SECRET,
    {
      subject: String(user.id),
      expiresIn: process.env.JWT_EXPIRES_IN || "1h",
    },
  );

  return {
    token,
    user: {
      id: user.id,
      email: user.email,
      role: user.role,
      orgId: user.orgId,
    },
  };
}