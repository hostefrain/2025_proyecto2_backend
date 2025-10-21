import { IsString } from 'class-validator';

export class CreateMarcaDto {
    @IsString()
    nombre: string;

    @IsString()
    descripcion: string;

    @IsString()
    logo: string;
}
