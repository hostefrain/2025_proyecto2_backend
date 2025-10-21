import { Venta } from "./entities/venta.entity";

export interface IVentaRepository{
    create(data: any): Promise<Venta>;
    findAll(): Promise<any[]>;
    findOne(id: string): Promise<any>;
    update(id: string, data: any): Promise<any>;
    remove(id: string): Promise<void>;
}