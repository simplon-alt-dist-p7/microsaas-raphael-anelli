import { utilisateurRepository } from "../repository/utilisateur.repository.ts";
import { Utilisateur } from "../models/utilisateur.models.ts";

class UtilisateurService {
    async getAllUtilisateurs(): Promise<Utilisateur[]>{
        const utilisateurs = await utilisateurRepository.findAllUtilisateurs();

        return utilisateurs;
    }
}

export const utilisateurService = new UtilisateurService();