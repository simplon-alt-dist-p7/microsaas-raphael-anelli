import { roleRepository } from "../repository/role.repository.ts";
import { Role } from "../models/role.model.ts";

class RoleService {
    async getAllRoles(): Promise<Role[]>{
        const roles = await roleRepository.findAllRoles();

        return roles;
    }
}

export const roleService = new RoleService();