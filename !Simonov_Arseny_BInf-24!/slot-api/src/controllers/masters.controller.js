// обрабатывает запросы на получение мастеров (всех или по ID)

import * as service from '../services/masters.service.js';
import { BadRequestError } from '../errors/errors.js';

// всех
export async function getAll(req, res, next) {
  try {
    const data = await service.getAll();
    res.json(data);
  } catch (error) {
    next(error);
  }
}

// маст по ID
export async function getOne(req, res, next) {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) throw new BadRequestError('ID должен быть числом');
    
    const data = await service.getById(id);
    res.json(data);
  } catch (error) {
    next(error);
  }
}

// создание нов мастрера
export async function create(req, res, next) {
  try {
    const { orgId, name } = req.body;
    if (!orgId || !name) {
      throw new BadRequestError('Поля orgId и name обязательны');
    }

    const data = await service.create(req.body);
    res.status(201).json(data);
  } catch (error) {
    next(error);
  }
}

// обнова данных
export async function update(req, res, next) {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) throw new BadRequestError('ID должен быть числом');

    const data = await service.update(id, req.body);
    res.json(data);
  } catch (error) {
    next(error);
  }
}

// del
export async function remove(req, res, next) {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) throw new BadRequestError('ID должен быть числом');

    await service.remove(id);
    res.json({ message: 'Мастер успешно удален' });
  } catch (error) {
    next(error);
  }
}