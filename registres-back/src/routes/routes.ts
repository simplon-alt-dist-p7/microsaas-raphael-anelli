import { Router } from "express";
import especeRoutes from "../routes/espece.routes.ts";
import universRoutes from "../routes/univers.routes.ts";
import environnementRoutes from "../routes/univers.routes.ts";
import roleRoutes from "../routes/role.routes.ts";
import utilisateurRoutes from "../routes/utilisateur.routes.ts";
import creatureRoutes from "../routes/creature.routes.ts";

const router = Router();

router.use("/especes", especeRoutes);
router.use("/univers", universRoutes);
router.use("/environnement", environnementRoutes);
router.use("/role", roleRoutes);
router.use("/utilisateur", utilisateurRoutes);
router.use("/creature", creatureRoutes);

export default router;