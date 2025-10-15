import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, UpdateDateColumn } from "typeorm";
import { Proveedor } from "src/proveedor/entities/proveedor.entity"
import { Categoria } from "src/categoria/entities/categoria.entity"

@Entity() // Nombre de la tabla en la base de datos
export class Servicio {
    @PrimaryGeneratedColumn("uuid")
    id: string;

    @Column({ type: 'varchar', length: 100 })
    nombre_servicio: string;

    @Column({ type: 'text' })
    descripcion: string;

    @Column({ type: 'interval' }) // Representa duración en formato de intervalo
    duracion: string;

    @Column({ type: 'float' })
    rating_promedio: number;

    @ManyToOne(() => Proveedor, proveedor => proveedor.servicio)
    proveedor: Proveedor;

    @ManyToOne(() => Categoria, categoria => categoria.servicio)
    categoria: Categoria;

    @CreateDateColumn()
    created_at: Date;

    @UpdateDateColumn()
    updated_at: Date;
}