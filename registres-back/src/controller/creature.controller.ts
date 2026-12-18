import type { Request, Response, NextFunction } from "express";
import { creatureService } from "../services/creature.service.ts";

class CreatureController {
    async getAllCreatures(req: Request, res: Response, next: NextFunction): Promise<void>{
        try{
            const creatures = await creatureService.getAllCreatures();
            res.status(200).json(creatures);
        }catch (error){
            next(error);
        }
    }
}

export const creatureController = new CreatureController();