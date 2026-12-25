// логика работы со связями мастеров и услуг.

import * as repository from '../data/services.repository.js';

export async function findAllByOrgId() {
    return await repository.findAll();
}

export async function getById(masterId, serviceId) {
    if (!Number.isInteger(masterId) || !Number.isInteger(serviceId)) {
        throw new BadRequestError('ID должны быть числами');
    }
    const data = await repository.findById(masterId, serviceId);
    if (!data) {
        throw new NotFoundError('Связь не найдена');
    }
    return data;
}

export async function create(data) {
    // Проверка: Нет ли уже такой связи?
    const existingLink = await repository.findById(data.masterId, data.serviceId);
    if (existingLink) {
        throw new BadRequestError('Такая связь уже существует');
    }
    const queryResult = await pool.query(
        'INSERT INTO master_services (master_id, service_id) VALUES ($1, $2) RETURNING *',
        [data.masterId, data.serviceId]
    );
    return mapMasterService(queryResult.rows[0]);
}

export async function remove(masterId, serviceId) {
    await pool.query(
        'DELETE FROM master_services WHERE master_id = $1 AND service_id = $2',
        [masterId, serviceId]
    );
}