import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, OneToOne, JoinColumn, CreateDateColumn, OneToMany } from 'typeorm';
import { User } from '../../../usuario/entities/usuario.entity';
import { Cliente } from '../../cliente/entities/cliente.entity';
import { DetalleVenta } from '../../detalle_venta/entities/detalle_venta.entity';

@Entity('ventas')
export class Venta {
  @PrimaryGeneratedColumn('uuid')
  id_venta: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  precioTotal: number;

  // 🔗 Muchas ventas pueden pertener a un usuario
  @ManyToOne(() => User, (user) => user.ventas, { nullable: false })
  @JoinColumn({ name: 'id_usuario' })
  usuario: User;

  @Column()
  id_usuario: string;

  // 🔗 Muchas ventas pueden pertenecer a un cliente
  @ManyToOne(() => Cliente, (cliente) => cliente.ventas, { nullable: false })
  @JoinColumn({ name: 'id_cliente' })
  cliente: Cliente;

  @Column()
  id_cliente: string;

  // 🔗 Una venta tiene MUCHOS detalles de venta (1:N)
  @OneToMany(() => DetalleVenta, (detalle) => detalle.venta)
  detalles: DetalleVenta[];

  @CreateDateColumn()
  createdAt: Date;
}
