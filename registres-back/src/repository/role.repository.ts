import { AppDataSource } from "../config/database.ts";
import { Role } from "../models/role.model.ts"; 
import { Repository } from "typeorm";

class RoleRepository {
    private repository: Repository<Role>;

    constructor(){
        this.repository = AppDataSource.getRepository(Role);
    }

    async findAllRoles(): Promise<Role[]> {
        return await this.repository.find();
    }
}

export const roleRepository = new RoleRepository();