import { Entity, PrimaryGeneratedColumn, Column, ManyToMany } from "typeorm";
import { Creature } from "./creature.model.ts";

@Entity({ name: "environnement", schema:"registres"})
export class Environnement {
    @PrimaryGeneratedColumn()
    id_environnement!: number;

    @Column({ type: "varchar", length: 30})
    type_environnement!: string;

    @ManyToMany(() => Creature, creature => creature.environnements)
    creatures!: Creature[];
}