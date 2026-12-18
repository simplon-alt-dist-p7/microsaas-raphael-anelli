import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from "typeorm";
import { Role } from "./role.model.ts";

@Entity({ name: "utilisateur", schema:"registres"})
export class Utilisateur {
    @PrimaryGeneratedColumn()
    id_utilisateur!: number;

    @Column({ type: "varchar", length: 15})
    uid_utilisateur!: string;

    @Column({ type: "varchar", length: 60})
    prenom_utilisateur!: string;

    @Column({ type: "varchar", length: 80})
    nom_utilisateur!: string;

    @Column({ type: "varchar", length: 50})
    pseudonyme_utilisateur!: string;

    @Column({ type: "varchar", length: 80})
    email_utilisateur!: string;

    @Column({ type: "varchar", length: 255})
    mot_de_passe_utilisateur!: string;

    @Column({ type: "boolean"})
    est_active_utilisateur!: boolean;

    @ManyToOne(() => Role)
    @JoinColumn({ name: "id_role", referencedColumnName: "id_role"})
    role!: Role;
}