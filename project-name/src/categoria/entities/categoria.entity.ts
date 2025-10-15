import { PrimaryGeneratedColumn, Column, Entity } from "typeorm";

@Entity()
export class Categoria {
    @PrimaryGeneratedColumn("uuid")
    id: string;

    @Column()
    nombre: string;

    @Column()
    descripcion: string;
}
