// логика фильтрации услуг по ID организации

import * as repository from '../data/services.repository.js';
import { NotFoundError } from '../errors/errors.js';

// все услуги
export async function getAll() {
    return await repository.findAll();
}


// услугу по ID (с проверкой существования)
export async function getById(id) {
    const service = await repository.findById(id);
    if (!service) {
        throw new NotFoundError('Услуга не найдена');
    }
    return service;
}

// все услуги конкретной организации
export async function getByOrgId(orgId) {
    const allServices = await repository.findAll();
    return allServices.filter(s => s.orgId === Number(orgId));
}

// Создать услугу
export async function create(data) {
    return await repository.create(data);
}

// Обновить существующую услугу
export async function update(id, data) {
    // 1.Проверяем существование услуги через существующий метод
    // Если её нет - ошибка Услуга не найдена,
    await getById(id);

    // 2.Если проверка пройдена, вызываем репозиторий для обновления
    // Метод репозитория должен возвращать обновлённый объект
    const updatedService = await repository.update(id, data);

    // пров, если null
    if (!updatedService) {
        throw new NotFoundError('Услуга не найдена');
    }

    return updatedService;
}

// Удалить услугу по ID
export async function remove(id) {
    // Проверка существования перед удалением (как у апдэйта)
    await getById(id);
    return await repository.remove(id);
}