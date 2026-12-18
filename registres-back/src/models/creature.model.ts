import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, ManyToMany, JoinTable } from "typeorm";
import { Utilisateur } from "./utilisateur.models.ts";
import { Espece } from "./espece.model.ts";
import { Environnement } from "./environnement.model.ts";
import { Univers } from "./univers.model.ts";

@Entity({ name: "creature", schema: "registres" })
export class Creature {
    @PrimaryGeneratedColumn()
    id_creature!: number;

    @Column({ type: "varchar", length: 15 })
    uid_creature!: string;

    @Column({ type: "varchar", length: 50 })
    nom_creature!: string;

    @Column({ type: "text" })
    description_creature!: string;

    @Column({ type: "varchar", length: 100 })
    lien_image_creature!: string;

    @Column({ type: "varchar", length: 80 })
    alt_image_creature!: string;

    @ManyToOne(() => Utilisateur)
    @JoinColumn({ name: "id_utilisateur", referencedColumnName: "id_utilisateur" })
    utilisateur!: Utilisateur;

    @ManyToOne(() => Espece)
    @JoinColumn({ name: "id_espece", referencedColumnName: "id_espece" })
    espece!: Espece;

    @ManyToMany(() => Environnement, environnement => environnement.creatures)
    @JoinTable({
        name: "relation_creature_environnement",
        schema: "registres",
        joinColumn: {
            name: "id_creature",
            referencedColumnName: "id_creature"
        },
        inverseJoinColumn: {
            name: "id_environnement",
            referencedColumnName: "id_environnement"
        }
    })
    environnements!: Environnement[];

    @ManyToMany(() => Univers, univers => univers.creatures)
    @JoinTable({
        name: "relation_creature_univers",
        schema: "registres",
        joinColumn: {
            name: "id_creature",
            referencedColumnName: "id_creature"
        },
        inverseJoinColumn: {
            name: "id_univers",
            referencedColumnName: "id_univers"
        }
    })
    univers!: Univers[];
}