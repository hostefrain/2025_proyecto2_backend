import { Entity, Column, PrimaryGeneratedColumn, ManyToMany, OneToMany } from 'typeorm';
import { Producto } from '../../producto/entities/producto.entity';

@Entity('categorias')
export class Categoria {
  @PrimaryGeneratedColumn('uuid')
  id_categoria: string;

  @Column()
  nombre: string;

  @Column({ type: 'text' })
  descripcion: string;

  // 🔗 UNA categoría puede estar en muchos productos (OneToMany)
  @OneToMany(() => Producto, (producto) => producto.categoria)
  producto: Producto;
}
