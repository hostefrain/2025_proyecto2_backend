import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { Venta } from '../../venta/entities/venta.entity';

@Entity('clientes')
export class Cliente {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  dni: string;

  @Column()
  nombre: string;

  @Column()
  telefono: string;

  // 🔗 Un cliente puede tener muchas ventas
  @OneToMany(() => Venta, (venta) => venta.cliente)
  ventas: Venta[];

}
