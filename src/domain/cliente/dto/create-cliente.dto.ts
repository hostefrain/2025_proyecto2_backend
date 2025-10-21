import { IsString } from "class-validator";

export class CreateClienteDto {
    
    @IsString()
    nombre: string;

    @IsString()
    telefono: string; 

    @IsString()
    dni: string;
}
