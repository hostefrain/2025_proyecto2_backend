import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, OneToMany } from 'typeorm';
import { Venta } from '../../domain/venta/entities/venta.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @Column({ default: false })
  isActive: boolean;

  @Column({ nullable: true, type: 'varchar' })
  activationToken: string | null;

  @Column({ nullable: true, type: 'varchar' })
  resetPasswordToken: string | null;

  @Column({ nullable: true, type: 'timestamp' })
  resetPasswordExpires: Date | null;

  @CreateDateColumn()
  createdAt: Date;

  // 🔗 Un usuario puede tener estar en muchas ventas
  @OneToMany(() => Venta, (venta) => venta.usuario)
  ventas: Venta[];

@Column({
  type: 'enum',
  enum: ['admin', 'vendedor'],
  default: 'vendedor',
})
role: 'admin' | 'vendedor' | string;
}