// SQL-запросы к таблице services

import { pool } from './db.js';

function mapService(row) {
  return {
    id: row.id,
    orgId: row.org_id,
    name: row.name,
    durationMin: row.duration_min,
    price: row.price,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export async function findAll() {
  const result = await pool.query('select * from services');
  return result.rows.map(mapService);
}

export async function findById(id) {
  const serviceId = Number(id);
  if (!Number.isInteger(serviceId)) return null;
  const result = await pool.query('select * from services where id = $1', [serviceId]);
  return result.rows[0] ? mapService(result.rows[0]) : null;
}

export async function create(data) {
  if (!data || !data.orgId || !data.name || data.price === undefined) return null;

  const result = await pool.query(
    `insert into services (org_id, name, duration_min, price) 
     values ($1, $2, $3, $4) returning *`,
    [data.orgId, data.name, data.durationMin || null, data.price]
  );
  return mapService(result.rows[0]);
}

export async function update(id, data) {
  const serviceId = Number(id);
  if (!Number.isInteger(serviceId)) return null;

  const result = await pool.query(
    `update services 
     set org_id = $1, name = $2, duration_min = $3, price = $4, updated_at = now()
     where id = $5 returning *`,
    [data.orgId, data.name, data.durationMin || null, data.price, serviceId]
  );
  return result.rows[0] ? mapService(result.rows[0]) : null;
}

export async function remove(id) {
  const serviceId = Number(id);
  if (!Number.isInteger(serviceId)) return null;

  const result = await pool.query('delete from services where id = $1 returning *', [serviceId]);
  return result.rows[0] ? mapService(result.rows[0]) : null;
}