// запросы на получение услуг

import * as service from '../services/services.service.js';
import { BadRequestError } from '../errors/errors.js';

export async function getAll(req, res, next) {
  try {
    res.json(await service.getAll());
  } catch (error) { next(error); }
}

export async function getOne(req, res, next) {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) throw new BadRequestError('ID должен быть числом');
    res.json(await service.getById(id));
  } catch (error) { next(error); }
}

export async function create(req, res, next) {
  try {
    const { orgId, name, price } = req.body;
    if (!orgId || !name || price === undefined) {
      throw new BadRequestError('Поля orgId, name и price обязательны');
    }
    res.status(201).json(await service.create(req.body));
  } catch (error) { next(error); }
}

export async function update(req, res, next) {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) throw new BadRequestError('ID должен быть числом');
    res.json(await service.update(id, req.body));
  } catch (error) { next(error); }
}

export async function remove(req, res, next) {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) throw new BadRequestError('ID должен быть числом');
    await service.remove(id);
    res.json({ message: 'Услуга успешно удалена' });
  } catch (error) { next(error); }
}

//export async function getMastersByServiceId(req, res, next) {
//    try {
//        const { serviceId } = req.params;
//        const masters = await service.getMastersByServiceId(serviceId);
//        res.json(masters);
//    } catch (error) {
//        next(error);
//    }
//}