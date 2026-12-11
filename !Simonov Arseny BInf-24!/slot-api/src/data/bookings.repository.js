// выполняет SQL-запросы к таблице bookings.

import { pool } from './db.js';

// Создать запись
export async function create(data) {
  const { orgId, serviceId, masterId, slotId, clientName, status } = data;
  const query = `
    INSERT INTO bookings (org_id, service_id, master_id, slot_id, client_name, status)
    VALUES ($1, $2, $3, $4, $5, $6)
    RETURNING 
      id, 
      org_id AS "orgId", 
      service_id AS "serviceId", 
      master_id AS "masterId", 
      slot_id AS "slotId", 
      client_name AS "clientName", 
      status;
  `;
  const values = [orgId, serviceId, masterId, slotId, clientName, status];
  const result = await pool.query(query, values);
  return result.rows[0];
}

// Найти запись по ID
export async function findById(id) {
  const query = `
    SELECT 
      id, 
      org_id AS "orgId", 
      service_id AS "serviceId", 
      master_id AS "masterId", 
      slot_id AS "slotId", 
      client_name AS "clientName", 
      status
    FROM bookings
    WHERE id = $1;
  `;
  const result = await pool.query(query, [id]);
  return result.rows[0];
}

// Проверить наличие активной записи
export async function findConfirmedBySlotId(slotId) {
  const query = `
    SELECT id FROM bookings 
    WHERE slot_id = $1 AND status = 'CONFIRMED';
  `;
  const result = await pool.query(query, [slotId]);
  return result.rows[0];
}

// Отменить запись
export async function cancel(id) {
  const query = `
    UPDATE bookings 
    SET status = 'CANCELLED', updated_at = NOW()
    WHERE id = $1
    RETURNING 
      id, 
      org_id AS "orgId", 
      service_id AS "serviceId", 
      master_id AS "masterId", 
      slot_id AS "slotId", 
      client_name AS "clientName", 
      status;
  `;
  const result = await pool.query(query, [id]);
  return result.rows[0];
}




// Получить все записи для тестовой страницы
export async function findAll() {
  const query = `
    SELECT 
      b.id, 
      b.client_name AS "clientName", 
      b.status,
      o.name AS "orgName",
      s.name AS "serviceName",
      m.name AS "masterName",
      ts.starts_at AS "startsAt"
    FROM bookings b
    JOIN organizations o ON b.org_id = o.id
    JOIN services s ON b.service_id = s.id
    JOIN masters m ON b.master_id = m.id
    JOIN time_slots ts ON b.slot_id = ts.id
    ORDER BY ts.starts_at AT TIME ZONE 'Europe/Moscow' ASC;
  `;
  const result = await pool.query(query);
  return result.rows;
}