import { IsNumber, IsUUID } from 'class-validator';

export class CreateDetalleVentaDto {
    
    @IsNumber()
    precioSubTotal: number;

    @IsNumber()
    cantidad: number;

    @IsUUID()
    id_producto: string;

    @IsUUID()
    id_venta: string;
}