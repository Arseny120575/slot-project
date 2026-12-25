// SQL-запросы

import { pool } from './db.js';

function mapMasterService(row) {
  return {
    masterId: row.master_id,
    serviceId: row.service_id,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}
// Получение всех связей
export async function findAll() {
    const queryResult = await pool.query(`
        select master_id, service_id, created_at, updated_at from master_services
    `);
    return queryResult.rows.map(row => mapMasterService(row));
}

// Поиск одной связи
// Так как таблица связующая, у нее нет одного уникального ID. 
// Уникальна только пара: ID мастера + ID услуги. По двум параметрам ($1 и $2)
export async function findById(masterId, serviceId) {
  const queryResult = await pool.query(
    'select master_id, service_id, created_at, updated_at from master_services where master_id = $1 and service_id = $2',
    [masterId, serviceId]
  );
  const row = queryResult.rows[0];
  
  return row ? mapMasterService(row) : null;
}

// Создание связи
export async function create(data) {
  if (!data || !data.masterId || !data.serviceId) {
    return null;
  }

  const queryResult = await pool.query(
    `insert into master_services (master_id, service_id) 
     values ($1, $2) 
     returning *`,
    [data.masterId, data.serviceId]
  );
  
  const row = queryResult.rows[0];
  return mapMasterService(row);
}

// Удаление связи
// по двум ID (параметр $1 и $2)
export async function remove(masterId, serviceId) {
  const queryResult = await pool.query(
    'delete from master_services where master_id = $1 and service_id = $2 returning *',
    [masterId, serviceId]
  );
  const row = queryResult.rows[0];
  return row ? mapMasterService(row) : null;
}