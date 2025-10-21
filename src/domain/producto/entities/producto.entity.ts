import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, ManyToMany, JoinTable, JoinColumn, OneToMany } from 'typeorm';
import { Categoria } from '../../categoria/entities/categoria.entity';
import { Marca } from '../../marca/entities/marca.entity';
import { Proveedor } from '../../proveedor/entities/proveedor.entity';
import { DetalleVenta } from '../../detalle_venta/entities/detalle_venta.entity';

@Entity('productos')
export class Producto {
  @PrimaryGeneratedColumn('uuid')
  id_producto: string;

  @Column()
  nombre: string;

  @Column({ type: 'text' })
  descripcion: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  precio: number;

  @Column({ type: 'text', nullable: true })
  imagen: string;

  @Column()
    stock: number;


  // 🔗 Un producto puede estar en muchos detalles de venta
  @OneToMany(() => DetalleVenta, (detalle) => detalle.producto)
  detallesVenta: DetalleVenta[];

  // 🔗 Muchos productos pueden tener una categoría (ManyToOne)
  @ManyToOne(() => Categoria, (categoria) => categoria.producto, { nullable: false })
  @JoinColumn({ name: 'id_categoria' })
  categoria: Categoria;

  @Column()
  id_categoria: string;

  // 🔗 Muchos productos pertenecen a UNA marca
  @ManyToOne(() => Marca, (marca) => marca.productos, { nullable: false })
  @JoinColumn({ name: 'id_marca' })
  marca: Marca;

  @Column()
  id_marca: string;

  // 🔗 Muchos productos pertenecen a UN proveedor
  @ManyToOne(() => Proveedor, (proveedor) => proveedor.productos, { nullable: false })
  @JoinColumn({ name: 'id_proveedor' })
  proveedor: Proveedor;

  @Column()
  id_proveedor: string;
}
