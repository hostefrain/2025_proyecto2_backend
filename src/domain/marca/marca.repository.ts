import { Injectable, InternalServerErrorException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { In, Repository } from "typeorm";
import { Marca } from "./entities/marca.entity";

@Injectable()
export class MarcaRepository {

    constructor(
        @InjectRepository(Marca)
        private readonly marcaRepository: Repository<Marca>,
    ) {}

    async create(data: any): Promise<any> {
        try {
        const marca = this.marcaRepository.create(data);
        return this.marcaRepository.save(marca);
        } catch (error) {
            throw new InternalServerErrorException(`Error al crear marca: ${error.message}`);
        }
    }

    async findAll(): Promise<any[]> {
        try {
        return this.marcaRepository.find();
        } catch (error) {
            throw new InternalServerErrorException(`Error al obtener marcas: ${error.message}`);
        }
    }

    async findOne(id_marca: string): Promise<any> {
        try {
        return this.marcaRepository.findOne( { where: { id_marca } } );
        } catch (error) {
            throw new InternalServerErrorException(`Error al obtener marca: ${error.message}`);
        }
    }

    async update(id_marca: string, data: any): Promise<any> {
        try {
        await this.marcaRepository.update(id_marca, data);
        return this.marcaRepository.findOne({ where: { id_marca } });
        } catch (error) {
            throw new InternalServerErrorException(`Error al actualizar marca: ${error.message}`);
        }
    }

    async remove(id: string): Promise<void> {
        try {
        await this.marcaRepository.delete(id);
        } catch (error) {
            throw new InternalServerErrorException(`Error al eliminar marca: ${error.message}`);
        }
    }

}