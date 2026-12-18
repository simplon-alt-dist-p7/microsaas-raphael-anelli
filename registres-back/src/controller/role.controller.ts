import type { Request, Response, NextFunction } from "express";
import { roleService } from "../services/role.service.ts";

class RoleController{
    async getAllRoles(req: Request, res: Response, next: NextFunction): Promise<void> {
        try{
            const roles = await roleService.getAllRoles();
            res.status(200).json(roles);
        }catch(error){
            next(error);
        }
    }
}

export const roleController = new RoleController();