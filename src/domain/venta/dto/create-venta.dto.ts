import { IsString, IsNumber, IsUUID, IsDate } from 'class-validator';

export class CreateVentaDto {

    @IsString()
    id_cliente: string;

    @IsNumber()
    precioTotal: number;
}
