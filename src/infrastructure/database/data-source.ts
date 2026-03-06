import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { ProductEntity } from './entities/ProductEntity';
import { RawMaterialEntity } from './entities/RawMaterialEntity';
import { ProductIngredientEntity } from './entities/ProductIngredientEntity';

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST ?? 'localhost',
  port: Number(process.env.DB_PORT ?? 5432),
  username: process.env.DB_USER ?? 'autoflex',
  password: process.env.DB_PASSWORD ?? 'autoflex',
  database: process.env.DB_NAME ?? 'autoflex_db',
  synchronize: process.env.NODE_ENV !== 'production',
  logging: process.env.NODE_ENV === 'development',
  entities: [ProductEntity, RawMaterialEntity, ProductIngredientEntity],
  migrations: [__dirname + '/migrations/**/*{.ts,.js}'],
});
