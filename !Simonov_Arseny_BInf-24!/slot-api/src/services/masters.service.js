// содержит логику получения мастеров

import * as repository from '../data/masters.repository.js';
import { NotFoundError } from '../errors/errors.js';

// все
export async function getAll() {
  return await repository.findAll();
}

// ппо id
export async function getById(id) {
  const master = await repository.findById(id);
  if (!master) {
    throw new NotFoundError("Мастер не найден");
  }
  return master;
}

export async function create(data) {
  return await repository.create(data);
}

export async function update(id, data) {
  await getById(id);
  return await repository.update(id, data);
}

export async function remove(id) {
  await getById(id);
  return await repository.remove(id);
}

export async function findAllByOrgId(organization) {
  // Возвращаем мастеров с реальными serviceIds из репозитория
  return await repository.findAllByOrgId(organization.id);
} 