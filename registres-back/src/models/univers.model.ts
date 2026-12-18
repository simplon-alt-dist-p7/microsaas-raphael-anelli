import { Entity, PrimaryGeneratedColumn, Column, ManyToMany } from "typeorm";
import { Creature } from "./creature.model.ts";

@Entity({ name: "univers", schema:"registres"})
export class Univers{
    @PrimaryGeneratedColumn()
    id_univers!: number;

    @Column({ type: "varchar", length: 50})
    nom_univers!: string;

    @ManyToMany(() => Creature, creature => creature.univers)
    creatures!: Creature[];
}