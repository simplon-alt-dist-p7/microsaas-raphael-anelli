import { AppDataSource } from "../config/database.ts";
import { Creature } from "../models/creature.model.ts";
import { Repository } from "typeorm";

class CreatureRepository {
    private repository: Repository<Creature>;

    constructor() {
        this.repository = AppDataSource.getRepository(Creature);
    }

    async findAllCreatures(): Promise<Creature[]> {
        return await this.repository.find();
    }
}

export const creatureRepository = new CreatureRepository();