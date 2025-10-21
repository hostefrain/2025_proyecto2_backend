import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsuarioModule } from './usuario/usuario.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import configuration from './config/configuration';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { VentaModule } from './domain/venta/venta.module';
import { DetalleVentaModule } from './domain/detalle_venta/detalle_venta.module';
import { ProductoModule } from './domain/producto/producto.module';
import { CategoriaModule } from './domain/categoria/categoria.module';
import { MarcaModule } from './domain/marca/marca.module';
import { ProveedorModule } from './domain/proveedor/proveedor.module';
import { ClienteModule } from './domain/cliente/cliente.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [configuration],  // 👈 AGREGADO: Carga el archivo de configuración
      envFilePath: '.env',    // 👈 AGREGADO: Especifica la ruta del .env
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        const isProduction = configService.get('NODE_ENV') === 'production';  // Corregido: era NODsE_ENV
        
        if (isProduction) {
          return {
            type: 'postgres',
            url: configService.get<string>('DATABASE_URL'),
            entities: [__dirname + '/**/*.entity{.ts,.js}'],
            synchronize: false,
            ssl: { rejectUnauthorized: false },
            logging: false,
          };
        } else {
          return {
            type: 'postgres',
            host: configService.get<string>('DATABASE_HOST', 'localhost'),
            port: configService.get<number>('DATABASE_PORT', 5432),
            username: configService.get<string>('DATABASE_USER', 'postgres'),
            password: configService.get<string>('DATABASE_PASSWORD'),
            database: configService.get<string>('DATABASE_NAME', 'p2_ventas'),
            entities: [__dirname + '/**/*.entity{.ts,.js}'],
            synchronize: true,
            ssl: false,
            logging: true,
          };
        }
      },
    }),
    UsuarioModule,
    AuthModule,
    VentaModule,
    DetalleVentaModule,
    ProductoModule,
    CategoriaModule,
    MarcaModule,
    ProveedorModule,
    ClienteModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}