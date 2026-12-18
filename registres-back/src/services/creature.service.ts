import { creatureRepository } from "../repository/creature.repository.ts";
import { Creature } from "../models/creature.model.ts";

class CreatureService{
    async getAllCreatures(): Promise<Creature[]>{
        const creatures = await creatureRepository.findAllCreatures();

        return creatures;
    }
}

export const creatureService = new CreatureService();