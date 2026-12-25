// запросы, связанные со связями мастеров и услуг

import * as service from '../services/master_services.service.js';

// GET все связи (возврат списком)
export async function getAll(req, res, next) {
  try {
    const data = await service.getAll();
    res.json(data);
  } catch (error) {
    next(error);
  }
}

// GET одна по ID
// Берем ID из адресной строки (req.params).
// В URL они приходят как строки, поэтому приводим их к числу Number(...)
// Если сервис вернул null (в базе нет такой пары), вернуть 404
export async function getOne(req, res, next) {
  try {
    const masterId = Number(req.params.masterId);
    const serviceId = Number(req.params.serviceId);
    
    const data = await service.getById(masterId, serviceId);
    if (!data) {
      return res.status(404).json({ message: 'Связь не найдена' });
    }
    res.json(data);
  } catch (error) {
    next(error);
  }
}

// POST создать связь
// Берем данные из тела запроса (req.body). 
// Если сервис вернул null (значит, не передали masterId или serviceId), вернуть 400
// Если всё ок - отдаем 201 Created и созданный объект.
export async function create(req, res, next) {
  try {
    const data = await service.create(req.body);
    if (!data) {
       return res.status(400).json({ message: 'Не переданы обязательные поля (masterId, serviceId)' });
    }
    res.status(201).json(data);
  } catch (error) {
    next(error);
  }
}

// DELETE удалить связь
// Снова берем ID из URL
// Если сервис вернул null (нечего удалять), отдаем 404
// Если удалил - отдаем 200 и сообщение об успехе
export async function remove(req, res, next) {
  try {
    const masterId = Number(req.params.masterId);
    const serviceId = Number(req.params.serviceId);
    
    const data = await service.remove(masterId, serviceId);
    if (!data) {
      return res.status(404).json({ message: 'Связь не найдена для удаления' });
    }
    res.json({ message: 'Удалено успешно', deletedItem: data });
  } catch (error) {
    next(error);
  }
}