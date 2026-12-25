// SQL-запросы к таблице time_slots

import { pool } from './db.js';

// Получить свободные слоты мастера
export async function findAvailableByMasterId(masterId) {
  const query = `
    SELECT 
      s.id, 
      s.master_id AS "masterId", 
      s.starts_at AS "startsAt", 
      s.ends_at AS "endsAt"
    FROM time_slots s
    WHERE s.master_id = $1
      AND (s.starts_at AT TIME ZONE 'Europe/Moscow')::date = (NOW() AT TIME ZONE 'Europe/Moscow')::date + 1
      AND NOT EXISTS (
        SELECT 1 FROM bookings b 
        WHERE b.slot_id = s.id AND b.status = 'CONFIRMED'
      )
    ORDER BY s.starts_at;
  `;
  const result = await pool.query(query, [masterId]);
  return result.rows;
}

// Найти слот по ID при отмене/создании
export async function findById(id) {
  const query = `
    SELECT 
      s.id, 
      s.master_id AS "masterId", 
      s.starts_at AS "startsAt", 
      s.ends_at AS "endsAt"
    FROM time_slots s
    WHERE s.id = $1;
  `;
  const result = await pool.query(query, [id]);
  return result.rows[0];
}