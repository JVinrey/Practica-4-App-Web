import { IsString } from "class-validator";
export class CreateUbicacionDto {
    @IsString()
    direccion: string;

    @IsString()
    ciudad: string;

    @IsString()
    provincia: string;

    @IsString()
    pais: string;
}
