import { Router } from 'express';
import * as controller from '../controllers/master_services.controller.js';

const router = Router();

// Блок 4.1: Маршруты
// Если придет GET-запрос на /api/master_services — вызовется getAll.
// Если придет POST на /api/master_services — вызовется create.

// Получить все связи
router.get('/', controller.getAll);

// Получить одну связь (передаем два ID через слэш)
router.get('/:masterId/:serviceId', controller.getOne);

// Создать связь (данные передаются в теле запроса JSON)
router.post('/', controller.create);

// Удалить связь
router.delete('/:masterId/:serviceId', controller.remove);

export default router;