import { Injectable, InternalServerErrorException } from "@nestjs/common";
import { IProveedorRepository } from "./IProveedorRepository";
import { InjectRepository } from "@nestjs/typeorm";
import { Proveedor } from "./entities/proveedor.entity";
import { Repository } from "typeorm";

@Injectable()
export class ProveedorRepository implements IProveedorRepository {

    constructor(
        @InjectRepository(Proveedor)
        private readonly proveedorRepository: Repository<Proveedor>,
    ) {}

    async create(data: any): Promise<any> {
        try {
        const proveedor = this.proveedorRepository.create(data);
        return this.proveedorRepository.save(proveedor);
        } catch (error) {
            throw new InternalServerErrorException(`Error al crear proveedor: ${error.message}`);
        }
    }

    async findAll(): Promise<any[]> {
        try {
        return this.proveedorRepository.find();
        } catch (error) {
            throw new InternalServerErrorException(`Error al obtener proveedores: ${error.message}`);
        }
    }

    async findOne(id_proveedor: string): Promise<any> {
        try {
        return this.proveedorRepository.findOne({ where: { id_proveedor } });
        } catch (error) {
            throw new InternalServerErrorException(`Error al obtener proveedor: ${error.message}`);
        }
    }

    async update(id_proveedor: string, data: any): Promise<any> {
        try {
        await this.proveedorRepository.update(id_proveedor, data);
        return this.proveedorRepository.findOne({ where: { id_proveedor } });
        } catch (error) {
            throw new InternalServerErrorException(`Error al actualizar proveedor: ${error.message}`);
        }
    }

    async remove(id_proveedor: string): Promise<void> {
        try {
        await this.proveedorRepository.delete(id_proveedor);
        } catch (error) {
            throw new InternalServerErrorException(`Error al eliminar proveedor: ${error.message}`);
        }
    }

}