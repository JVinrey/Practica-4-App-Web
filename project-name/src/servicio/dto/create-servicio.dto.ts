import { IsString, IsNumber, IsUUID } from "class-validator";

export class CreateServicioDto {
  @IsString()
  nombre_servicio: string;

  @IsString()
  descripcion: string;

  @IsString() // Puedes ajustar según el formato de duración esperado
  duracion: string;

  @IsNumber()
  rating_promedio: number;

  @IsUUID()
  proveedorId: string; // ID del proveedor relacionado

  @IsUUID()
  categoriaId: string; // ID de la categoría relacionada
}