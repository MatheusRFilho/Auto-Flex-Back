import 'reflect-metadata';
import Fastify, { FastifyInstance } from 'fastify';
import cors from '@fastify/cors';
import { DataSource } from 'typeorm';

import { TypeOrmProductRepository } from '../database/repositories/TypeOrmProductRepository';
import { TypeOrmRawMaterialRepository } from '../database/repositories/TypeOrmRawMaterialRepository';
import { TypeOrmProductIngredientRepository } from '../database/repositories/TypeOrmProductIngredientRepository';

import { ListProducts } from '../../application/use-cases/products/ListProducts';
import { GetProduct } from '../../application/use-cases/products/GetProduct';
import { CreateProduct } from '../../application/use-cases/products/CreateProduct';
import { UpdateProduct } from '../../application/use-cases/products/UpdateProduct';
import { DeleteProduct } from '../../application/use-cases/products/DeleteProduct';

import { ListRawMaterials } from '../../application/use-cases/raw-materials/ListRawMaterials';
import { GetRawMaterial } from '../../application/use-cases/raw-materials/GetRawMaterial';
import { CreateRawMaterial } from '../../application/use-cases/raw-materials/CreateRawMaterial';
import { UpdateRawMaterial } from '../../application/use-cases/raw-materials/UpdateRawMaterial';
import { DeleteRawMaterial } from '../../application/use-cases/raw-materials/DeleteRawMaterial';

import { ListProductIngredients } from '../../application/use-cases/product-ingredients/ListProductIngredients';
import { AddProductIngredient } from '../../application/use-cases/product-ingredients/AddProductIngredient';
import { UpdateProductIngredient } from '../../application/use-cases/product-ingredients/UpdateProductIngredient';
import { RemoveProductIngredient } from '../../application/use-cases/product-ingredients/RemoveProductIngredient';

import { GetProductionSuggestion } from '../../application/use-cases/production/GetProductionSuggestion';

import { ProductController } from './controllers/ProductController';
import { RawMaterialController } from './controllers/RawMaterialController';
import { ProductIngredientController } from './controllers/ProductIngredientController';
import { ProductionController } from './controllers/ProductionController';

import { productRoutes } from './routes/productRoutes';
import { rawMaterialRoutes } from './routes/rawMaterialRoutes';
import { productIngredientRoutes } from './routes/productIngredientRoutes';
import { productionRoutes } from './routes/productionRoutes';
import { registerErrorHandler } from './errorHandler';

export function buildApp(dataSource: DataSource): FastifyInstance {
  const app = Fastify({ logger: process.env.NODE_ENV !== 'test' });

  app.register(cors, { origin: true });

  const productRepo = new TypeOrmProductRepository(dataSource);
  const rawMaterialRepo = new TypeOrmRawMaterialRepository(dataSource);
  const productIngredientRepo = new TypeOrmProductIngredientRepository(dataSource);

  const productController = new ProductController(
    new ListProducts(productRepo),
    new GetProduct(productRepo),
    new CreateProduct(productRepo),
    new UpdateProduct(productRepo),
    new DeleteProduct(productRepo),
  );

  const rawMaterialController = new RawMaterialController(
    new ListRawMaterials(rawMaterialRepo),
    new GetRawMaterial(rawMaterialRepo),
    new CreateRawMaterial(rawMaterialRepo),
    new UpdateRawMaterial(rawMaterialRepo),
    new DeleteRawMaterial(rawMaterialRepo),
  );

  const productIngredientController = new ProductIngredientController(
    new ListProductIngredients(productIngredientRepo, productRepo),
    new AddProductIngredient(productIngredientRepo, productRepo, rawMaterialRepo),
    new UpdateProductIngredient(productIngredientRepo),
    new RemoveProductIngredient(productIngredientRepo),
  );

  const productionController = new ProductionController(
    new GetProductionSuggestion(productRepo, rawMaterialRepo),
  );

  productRoutes(app, productController);
  rawMaterialRoutes(app, rawMaterialController);
  productIngredientRoutes(app, productIngredientController);
  productionRoutes(app, productionController);

  registerErrorHandler(app);

  return app;
}
