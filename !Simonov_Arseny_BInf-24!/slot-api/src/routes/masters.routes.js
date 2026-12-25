// связывает URL-адреса мастеров с их контроллером

import { Router } from 'express';
import * as controller from '../controllers/masters.controller.js';

const router = Router();

// GET /api/masters
router.get('/', controller.getAll);

// GET /api/masters/:id
router.get('/:id', controller.getOne);

// POST /api/masters
router.post('/', controller.create);

// PUT /api/masters/:id
router.put('/:id', controller.update);

// DELETE /api/masters/:id
router.delete('/:id', controller.remove);

export default router;