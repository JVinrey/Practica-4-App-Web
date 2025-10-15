import { IsString, IsDateString, IsEnum, IsNumber, IsInt, Min, max, Max } from "class-validator";

export enum EstadoReserva {
    PENDIENTE = "pendiente",
    CONFIRMADA = "confirmada",
    CANCELADA = "cancelada"
}

export class CreateReservaDto {
    @IsDateString()
    fecha: string;

    @IsString()
    hora: string; // formato "HH:mm:ss"

    @IsEnum(EstadoReserva)
    estado: EstadoReserva;

    @IsNumber()
    @Min(0)
    total_estimado: number;

    @IsInt()
    @Min(1)
    @Max(1)
    cliente_id: number;
}