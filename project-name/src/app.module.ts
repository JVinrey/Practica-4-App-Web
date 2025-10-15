import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './users/entities/user.entity';
import { ClienteModule } from './cliente/cliente.module';
import { ProveedorModule } from './proveedor/proveedor.module';
import { UbicacionModule } from './ubicacion/ubicacion.module';
import { CategoriaModule } from './categoria/categoria.module';
import { Cliente } from './cliente/entities/cliente.entity';
import { Proveedor } from './proveedor/entities/proveedor.entity';
import { Ubicacion } from './ubicacion/entities/ubicacion.entity';
import { Categoria } from './categoria/entities/categoria.entity';
import { UsersModule } from './users/users.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'mi-base-de-datos.sqlite',
      entities: [User, Cliente, Proveedor, Ubicacion, Categoria],
      synchronize: true,
    }),
    UsersModule,
    ClienteModule,
    ProveedorModule,
    UbicacionModule,
    CategoriaModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
