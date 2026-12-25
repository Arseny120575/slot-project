// выполняет SQL-запросы к таблице masters

import { pool } from './db.js';

// Преобразование из БД в API (теперь асинхронное, так как делаем доп. запрос)
async function mapMaster(row) {
  // ID услуг, которые оказывает этот мастер
  const servicesQuery = await pool.query(
    'SELECT service_id FROM master_services WHERE master_id = $1',
    [row.id]
  );
  const serviceIds = servicesQuery.rows.map(s => s.service_id);

  return {
    id: row.id,
    orgId: row.org_id,
    name: row.name,
    specialization: row.specialization,
    serviceIds: serviceIds,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

// всех мастеров
export async function findAll() {
  const queryResult = await pool.query(
    'select id, org_id, name, specialization, created_at, updated_at from masters'
  );
  return Promise.all(queryResult.rows.map(row => mapMaster(row)));
}

// мастеров конкретной организации
export async function findAllByOrgId(orgId) {
  const organizationId = Number(orgId);
  if (!Number.isInteger(organizationId)) return [];

  const queryResult = await pool.query(
    'select id, org_id, name, specialization, created_at, updated_at from masters where org_id = $1 order by id',
    [organizationId]
  );
  
  return Promise.all(queryResult.rows.map(row => mapMaster(row)));
}

// одного мастера по ID
export async function findById(id) {
  const masterId = Number(id);
  if (!Number.isInteger(masterId)) return null; 

  const queryResult = await pool.query(
    'select id, org_id, name, specialization, created_at, updated_at from masters where id = $1',
    [masterId]
  );
  const row = queryResult.rows[0];
  return row ? await mapMaster(row) : null;
}

// Создать
export async function create(data) {
  if (!data || !data.orgId || !data.name) return null;

  const queryResult = await pool.query(
    `insert into masters (org_id, name, specialization)
     values ($1, $2, $3)
     returning *`,
    [data.orgId, data.name, data.specialization || null]
  );
  const row = queryResult.rows[0];
  return await mapMaster(row);
}

// Обновить 
export async function update(id, data) {
  const masterId = Number(id);
  if (!Number.isInteger(masterId)) return null;

  const queryResult = await pool.query(
    `update masters
     set org_id = $1, name = $2, specialization = $3, updated_at = now()
     where id = $4
     returning *`,
    [data.orgId, data.name, data.specialization || null, masterId]
  );
  const row = queryResult.rows[0];
  return row ? await mapMaster(row) : null;
}

// Удалить 
export async function remove(id) {
  const masterId = Number(id);
  if (!Number.isInteger(masterId)) return null;

  const queryResult = await pool.query(
    'delete from masters where id = $1 returning *',
    [masterId]
  );
  const row = queryResult.rows[0];
  return row ? await mapMaster(row) : null;
}