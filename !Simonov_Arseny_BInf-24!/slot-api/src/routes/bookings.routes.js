import { Router } from 'express';
import * as bookingsController from '../controllers/bookings.controller.js';
import { authenticate, requireRole } from '../middlewares/auth.js';

const router = Router();

// Публичный маршрут: слоты мастера можно смотреть без входа
router.get('/organizations/:id/masters/:masterId/slots', bookingsController.getSlots);

// Дальше — только для аутентифицированных пользователей
router.use(authenticate);

// POST /api/bookings — только CLIENT
router.post('/bookings', requireRole('CLIENT'), bookingsController.create);

// POST /api/bookings/:id/cancel — CLIENT или ORG_ADMIN
router.post(
  '/bookings/:id/cancel',
  requireRole('CLIENT', 'ORG_ADMIN'),
  bookingsController.cancel,
);

// GET /api/bookings/my — свои записи (CLIENT)
router.get('/bookings/my', requireRole('CLIENT'), bookingsController.getOwn);

// GET /api/bookings/organization — записи организации (ORG_ADMIN)
router.get(
  '/bookings/organization',
  requireRole('ORG_ADMIN'),
  bookingsController.getOrganizationBookings,
);

// GET /api/bookings — все записи (для теста)
router.get('/bookings', bookingsController.getAll);

export default router;