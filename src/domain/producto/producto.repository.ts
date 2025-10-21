import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Producto } from './entities/producto.entity';
import { IProductoRepository } from './IProductoRepository';

@Injectable()
export class ProductoRepository implements IProductoRepository {
    constructor(
        @InjectRepository(Producto)
        private readonly repository: Repository<Producto>
    ) {}

    async create(data: any): Promise<any> {
        try {
            return this.repository.save(data);
        } catch (error) {
            throw new InternalServerErrorException(`Error al crear producto: ${error.message}`);
        }
    }

    async findAll(): Promise<any[]> {
        try {
            return this.repository.find({
                relations: ['marca', 'proveedor', 'categoria'],
        });
        } catch (error) {
            throw new InternalServerErrorException(`Error al obtener productos: ${error.message}`);
        }
    }

    async findOne(id_producto: string): Promise<any> {
        try {
            return this.repository.findOne({ where: { id_producto } });
        } catch (error) {
            throw new InternalServerErrorException(`Error al obtener producto: ${error.message}`);
        }
    }

    async update(id: string, data: any): Promise<any> {
        try {
            // Usar { id_producto: id } como criterio de búsqueda
            await this.repository.update({ id_producto: id }, data);
            return this.findOne(id);
        } catch (error) {
            throw new InternalServerErrorException(`Error al actualizar producto: ${error.message}`);
        }
    }

    async remove(id: string): Promise<void> {
        try {
            await this.repository.delete({ id_producto: id });
        } catch (error) {
            throw new InternalServerErrorException(`Error al eliminar producto: ${error.message}`);
        }
    }
}