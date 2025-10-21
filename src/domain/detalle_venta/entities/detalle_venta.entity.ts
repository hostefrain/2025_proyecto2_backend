import { Entity, Column, PrimaryGeneratedColumn, OneToOne, ManyToMany, JoinColumn, JoinTable, ManyToOne } from 'typeorm';
import { Venta } from '../../venta/entities/venta.entity';
import { Producto } from '../../producto/entities/producto.entity';

@Entity('detalle_ventas')
export class DetalleVenta {
  @PrimaryGeneratedColumn('uuid')
  id_detalle_venta: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  precioSubTotal: number;

  @Column({ type: 'integer'})
  cantidad: number

  // 🔗 Muchos detalles pertenecen a UNA venta
  @ManyToOne(() => Venta, (venta) => venta.detalles, { nullable: false })
  @JoinColumn({ name: 'id_venta' })
  venta: Venta;

  @Column()
  id_venta: string;

    // 🔗 Un detalle tiene un producto
  @ManyToOne(() => Producto, (producto) => producto.detallesVenta, { nullable: false })
  @JoinColumn({ name: 'id_producto' })
  producto: Producto;

  @Column()
  id_producto: string;
}
