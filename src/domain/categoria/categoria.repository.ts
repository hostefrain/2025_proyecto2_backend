import { Injectable, InternalServerErrorException } from "@nestjs/common";
import { ICategoriaRepository } from "./ICategoriaRepository";
import { Categoria } from "./entities/categoria.entity";
import { Repository } from "typeorm";
import { InjectRepository } from "@nestjs/typeorm";

@Injectable()
export class CategoriaRepository implements ICategoriaRepository {
    
    constructor(
        @InjectRepository(Categoria)
        private readonly categoriaRepository: Repository<Categoria>,
    ) {}

    async create(data: any): Promise<any> {
        try {
        const categoria = this.categoriaRepository.create(data);
        return this.categoriaRepository.save(categoria);
        } catch (error) {
            throw new InternalServerErrorException(`Error al crear categoria: ${error.message}`);
        }
    }

    async findAll(): Promise<any[]> {
        try {
        return this.categoriaRepository.find();
        } catch (error) {
            throw new InternalServerErrorException(`Error al obtener categorias: ${error.message}`);
        }
    }

    async findOne(id_categoria: string): Promise<any> {
        try {
        return this.categoriaRepository.findOne( { where: { id_categoria } } );
        } catch (error) {
            throw new InternalServerErrorException(`Error al obtener categoria: ${error.message}`);
        }
    }

    async update(id_categoria: string, data: any): Promise<any> {
        try {
        await this.categoriaRepository.update(id_categoria, data);
        return this.categoriaRepository.findOne({ where: { id_categoria } });
        } catch (error) {
            throw new InternalServerErrorException(`Error al actualizar categoria: ${error.message}`);
        }
    }

    async remove(id: string): Promise<void> {
        try {
        await this.categoriaRepository.delete(id);
        } catch (error) {
            throw new InternalServerErrorException(`Error al eliminar categoria: ${error.message}`);
        }
    }

}