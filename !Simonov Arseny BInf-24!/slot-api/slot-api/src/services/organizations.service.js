import { organizations } from "../data/data.js";
import { NotFoundError } from "../errors/errors.js";

// Список организаций, при необходимости – только из одного города
export function findAll({ city } = {}) {
  if (!city) return organizations;
  return organizations.filter((org) => org.city === city);
}

// Одна организация; если ее нет – ошибка «не найдено»
export function findById(id) {
  const organization = organizations.find((org) => org.id === id);
  if (!organization) {
    throw new NotFoundError("Организация не найдена");
  }
  return organization;
}
