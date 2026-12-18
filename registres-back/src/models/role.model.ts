import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity({ name: "role", schema:"registres"})
export class Role {
    @PrimaryGeneratedColumn()
    id_role!: number;

    @Column({ type: "varchar", length: 20})
    nom_role!: string;
}