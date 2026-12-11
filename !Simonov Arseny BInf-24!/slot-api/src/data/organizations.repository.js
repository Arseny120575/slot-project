// выполняет SQL-запросы к таблице organizations

import { pool } from './db.js';

function mapOrganization(row) {
  return {
    id: row.id,
    name: row.name,
    city: row.city,
    address: row.address,
    timezone: row.timezone,
    created_at: row.created_at,
    updated_at: row.updated_at
  }
}

export async function findAll({city}) {
  const queryResult = await pool.query(
    'select o.id, o.name, o.city, o.address, o.timezone, o.created_at, o.updated_at from organizations o'
  );
  const rows = queryResult.rows;
  
  if (city) {
    return rows.filter((row) => row.city === city);
  }

  return rows.map((row) => mapOrganization(row));
}

export async function findById(id) {
  const orgId = Number(id);
  if (!Number.isInteger(orgId)) return null;

  const queryResult = await pool.query(
    'select o.id, o.name, o.city, o.address, o.timezone, o.created_at, o.updated_at from organizations o where o.id = $1',
    [orgId]
  );
  const rows = queryResult.rows;
  const result = rows.map((row) => mapOrganization(row));
  return result[0];
}

export async function create(data) {
  if (!data || !data.name || !data.city || !data.address || !data.timezone) {
    return null;
  }

  const queryResult = await pool.query(
    `insert into organizations (name, city, address, timezone) 
     values ($1, $2, $3, $4) 
     returning *`,
    [data.name, data.city, data.address, data.timezone]
  );

  const rows = queryResult.rows;
  return mapOrganization(rows[0]);
}

export async function update(id, data) {
  const orgId = Number(id);
  if (!Number.isInteger(orgId)) return null;

  const queryResult = await pool.query(
    `update organizations 
     set name = $1, city = $2, address = $3, timezone = $4 
     where id = $5 
     returning *`,
    [data.name, data.city, data.address, data.timezone, orgId]
  );

  const rows = queryResult.rows;
  if (rows.length === 0) return null;
  return mapOrganization(rows[0]); // Вызываем функцию
}

export async function remove(id) {
  const orgId = Number(id);
  if (!Number.isInteger(orgId)) return null;

  const queryResult = await pool.query(
    'delete from organizations where id = $1 returning *', 
    [orgId]
  );

  const rows = queryResult.rows;
  if (rows.length === 0) return null;
  return mapOrganization(rows[0]); // Вызываем функцию
}