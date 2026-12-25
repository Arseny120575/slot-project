import { Router } from "express";
import * as organizationsController from "../controllers/organizations.controller.js";

const router = Router();

// Префикс /api/organizations задан в app.js
router.get("/", organizationsController.getAll);
router.get("/:id", organizationsController.getById);
router.get("/:id/services", organizationsController.getServicesByOrgId);
router.get("/:id/masters", organizationsController.getMastersByOrgId);

export default router;
