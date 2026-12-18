import { Router } from "express";
import { roleController } from "../controller/role.controller.ts";

const router = Router();

// Récupérer tous les rôles
router.get("/", roleController.getAllRoles);

export default router;