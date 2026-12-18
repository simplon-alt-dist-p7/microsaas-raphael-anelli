import { AppDataSource } from "../config/database.ts";
import { Utilisateur } from "../models/utilisateur.models.ts";
import { Repository } from "typeorm";

class UtilisateurRepository {
    private repository: Repository<Utilisateur>;

    constructor() {
        this.repository = AppDataSource.getRepository(Utilisateur);
    }

    async findAllUtilisateurs(): Promise<Utilisateur[]> {
        return await this.repository.find();
    }
}

export const utilisateurRepository = new UtilisateurRepository();