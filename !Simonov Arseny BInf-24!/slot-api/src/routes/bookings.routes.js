// связывает URL-адреса (/bookings, /slots) с функциями из bookings.controller.js

import { Router } from 'express';
import * as bookingsController from '../controllers/bookings.controller.js';

const router = Router();

// GET /api/organizations/:id/masters/:masterId/slots
router.get('/organizations/:id/masters/:masterId/slots', bookingsController.getSlots);

// POST /api/bookings
router.post('/bookings', bookingsController.create);

// POST /api/bookings/:id/cancel
router.post('/bookings/:id/cancel', bookingsController.cancel);

// Маршрут для получения всех записей для тестов
router.get('/bookings', bookingsController.getAll);


export default router;