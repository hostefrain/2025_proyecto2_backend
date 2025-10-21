export interface IDetalleVentaRepository {
    create(data: any): Promise<any>;
    findAll(): Promise<any[]>;
    findOne(id: string, relations?: string[]): Promise<any>;
    update(id: string, data: any): Promise<any>;
    remove(id: string): Promise<void>;
}