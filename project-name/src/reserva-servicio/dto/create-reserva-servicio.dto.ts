import { IsString, IsDate, IsUUID } from "class-validator";

export class CreateReservaServicioDto {
  @IsDate()
  fechaReserva: Date;

  @IsString()
  estado: string;

  @IsUUID()
  reservaId: string; // ID de la reserva relacionada

  @IsUUID()
  servicioId: string; // ID del servicio relacionado
}