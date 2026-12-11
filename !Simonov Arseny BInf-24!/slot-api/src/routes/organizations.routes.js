// связывает URL-адреса организаций с их контроллером

import { Router } from "express";
import * as organizationsController from "../controllers/organizations.controller.js";

const router = Router();

router.get("/", organizationsController.getAll);
router.get("/:id", organizationsController.getById);
router.get("/:id/services", organizationsController.getServicesByOrgId);
router.get("/:id/masters", organizationsController.getMastersByOrgId);

export default router;
