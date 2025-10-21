import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { DetalleVenta } from "./entities/detalle_venta.entity";
import { Repository } from "typeorm";
import { IDetalleVentaRepository } from "./IDetalle_ventaRepository";

@Injectable()
export class DetalleVentaRepository implements IDetalleVentaRepository {

    constructor(
        @InjectRepository(DetalleVenta)
        private readonly detalleVentaRepository: Repository<DetalleVenta>,
    ) {}

    async create(data: any): Promise<any> {
        try {
        const detalleVenta = this.detalleVentaRepository.create(data);
        return await this.detalleVentaRepository.save(detalleVenta);
        } catch (error) {
            throw new Error(`Error al crear detalle de venta: ${error.message}`);
        }
    }

    async findAll(): Promise<any[]> {
        try {
        return this.detalleVentaRepository.find();
        } catch (error) {
            throw new Error(`Error al obtener detalles de venta: ${error.message}`);
        }
    }

    async findOne(id_detalle_venta: string, relations?: string[]): Promise<any> {
        try {
    return this.detalleVentaRepository.findOne({ 
        where: { id_detalle_venta },
        ...(relations && { relations })
    });
        } catch (error) {
            throw new Error(`Error al obtener detalle de venta: ${error.message}`);
        }
    }   

    async update(id_detalle_venta: string, data: any): Promise<any> {
        try {
        await this.detalleVentaRepository.update(id_detalle_venta, data);
        return this.detalleVentaRepository.findOne({ where: { id_detalle_venta } });
        } catch (error) {
            throw new Error(`Error al actualizar detalle de venta: ${error.message}`);
        }
    }

    async remove(id_detalle_venta: string): Promise<void> {
        try {
        await this.detalleVentaRepository.delete(id_detalle_venta);
        } catch (error) {
            throw new Error(`Error al eliminar detalle de venta: ${error.message}`);
        }
    }
}