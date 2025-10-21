import { Injectable } from "@nestjs/common";
import { IVentaRepository } from "./IVentaRepository";
import { InjectRepository } from "@nestjs/typeorm";
import { Venta } from "./entities/venta.entity";
import { Repository } from "typeorm";

@Injectable()
export class VentaRepository implements IVentaRepository {

    constructor(
        @InjectRepository(Venta)
        private readonly ventaRepository: Repository<Venta>,
    ) {}

    async create(data: any): Promise<any> {
        try {
        const venta = this.ventaRepository.create(data);
        return this.ventaRepository.save(venta);
        } catch (error) {
            throw new Error(`Error al crear venta: ${error.message}`);
        }
    }

    async findAll(): Promise<any[]> {
        try {
        return this.ventaRepository.find({
    relations: ['cliente', 'detalles', 'detalles.producto'],
  });
        } catch (error) {
            throw new Error(`Error al obtener ventas: ${error.message}`);
        }
    }

    async findOne(id_venta: string): Promise<any> {
        try {
        return this.ventaRepository.findOne({ where: { id_venta } });
        } catch (error) {
            throw new Error(`Error al obtener venta: ${error.message}`);
        }
    }

    async update(id_venta: string, data: any): Promise<any> {
        try {
        await this.ventaRepository.update(id_venta, data);
        return this.ventaRepository.findOne({ where: { id_venta } });
        } catch (error) {
            throw new Error(`Error al actualizar venta: ${error.message}`);
        }
    }

    async remove(id_venta: string): Promise<void> {
        try {
        await this.ventaRepository.delete(id_venta);
        } catch (error) {
            throw new Error(`Error al eliminar venta: ${error.message}`);
        }
    }
}