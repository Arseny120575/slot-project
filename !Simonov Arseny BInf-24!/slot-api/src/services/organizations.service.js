// логика обработки данных организаций перед отправкой клиентуу

import * as organizationRepository from "../data/organizations.repository.js";
import { NotFoundError } from "../errors/errors.js";

// Список организаций. при необходимости - только из одного города
export async function findAll({ city } = {}) {
  return await  organizationRepository.findAll({city});
}

// Одна организация. если ее нет - ошибка «не найдено»
export async function findById(id) {
  const  organization = await organizationRepository.findById(id);
  if (!organization) throw new NotFoundError("Организация не найдена");
  return organization;
}