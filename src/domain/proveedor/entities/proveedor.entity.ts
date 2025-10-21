import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { Producto } from '../../producto/entities/producto.entity';

@Entity('proveedores')
export class Proveedor {
  @PrimaryGeneratedColumn('uuid')
  id_proveedor: string;

  @Column()
  nombre: string;

  // 🔗 Un proveedor puede estar en muchos productos
  @OneToMany(() => Producto, (producto) => producto.proveedor)
  productos: Producto[];
}
