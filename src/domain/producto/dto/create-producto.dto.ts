import { IsString, IsNumber, IsUUID } from 'class-validator';

export class CreateProductoDto {
    @IsString()
    nombre: string;

    @IsString()
    descripcion: string;

    @IsNumber()
    precio: number;

    @IsString()
    imagen: string;

    @IsNumber()
    stock: number;

    @IsUUID()
    id_categoria: string;

    @IsUUID()
    id_marca: string;

    @IsUUID()
    id_proveedor: string;
}
