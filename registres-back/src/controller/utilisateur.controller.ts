import type { Request, Response, NextFunction } from "express";
import { utilisateurService } from "../services/utilisateur.service.ts";

class UtilisateurController{
    async getAllUtilisateurs(req: Request, res: Response, next: NextFunction): Promise<void>{
        try{
            const utilisateurs = await utilisateurService.getAllUtilisateurs();
            res.status(200).json(utilisateurs);
        }catch (error){
            next(error);
        }
    }
}

export const utilisateurController = new UtilisateurController();