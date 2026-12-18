import { Router } from "express";
import { creatureController } from "../controller/creature.controller.ts";

const router = Router();

// Récupérer toutes les créatures
router.get("/", creatureController.getAllCreatures);

export default router;