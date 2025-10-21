import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { Producto } from '../../producto/entities/producto.entity';

@Entity('marcas')
export class Marca {
  @PrimaryGeneratedColumn('uuid')
  id_marca: string;

  @Column()
  nombre: string;

  @Column({ type: 'text' })
  descripcion: string;

  @Column({ nullable: true })
  logo: string;

  // 🔗 Una marca puede estar en muchos productos
  @OneToMany(() => Producto, (producto) => producto.marca)
  productos: Producto[];
}
