import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCategoriaDto } from './dto/create-categoria.dto';
import { UpdateCategoriaDto } from './dto/update-categoria.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Categoria } from './entities/categoria.entity';
import { Repository } from 'typeorm';

@Injectable()
export class CategoriaService {
  constructor(
    @InjectRepository(Categoria)
    private Categoriarepositorio: Repository<Categoria>
  ){}
  async create(createCategoriaDto: CreateCategoriaDto) {
    const categoria = this.Categoriarepositorio.create(createCategoriaDto);
    return await this.Categoriarepositorio.save(categoria);
  }

  async findAll() {
    return await this.Categoriarepositorio.find();
  }

  async findOne(id: string) {

    const categoria = await this.Categoriarepositorio.findOneBy({ id: id });
    if (!categoria) {
      throw new NotFoundException("No se encontró la categoría");
    }
    return await this.Categoriarepositorio.findOneBy({ id: id });
  }

  async update(id: string, updateCategoriaDto: UpdateCategoriaDto) {
    
    const categoria = await this.Categoriarepositorio.findOneBy({ id: id });
    if (!categoria){
      throw new NotFoundException("No se encontró esa categoría");
    }
    await this.Categoriarepositorio.update(id, updateCategoriaDto);

    const categoriaActualizada = await this.Categoriarepositorio.findOneBy({ id: id });
    return categoriaActualizada;
  }

  async remove(id: string) {
    const categoriaEncontrada = await this.findOne(id)
    await this.Categoriarepositorio.remove(categoriaEncontrada as Categoria)
    return {message: "Categoria Eliminada"};
  }
}
