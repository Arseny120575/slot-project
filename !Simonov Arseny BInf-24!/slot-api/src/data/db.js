// создает и экспортирует пул подключений к базе данных PostgreSQL

import dotenv from "dotenv";
import { Pool } from "pg";

dotenv.config();

export const pool = new Pool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_DATABASE,
});

pool.on('error', (err) => {
    console.error('Ошибка соединения с БД PostgreSQL', err);
});