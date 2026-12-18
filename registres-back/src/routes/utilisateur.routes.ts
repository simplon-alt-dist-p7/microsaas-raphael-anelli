import { Router } from "express";
import { utilisateurController } from "../controller/utilisateur.controller.ts";

const router = Router();

// Récupérer tous les utilisateurs
router.get("/", utilisateurController.getAllUtilisateurs);

export default router;