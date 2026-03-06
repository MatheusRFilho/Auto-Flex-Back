import { FastifyInstance } from 'fastify';
import { ProductController } from '../controllers/ProductController';

export function productRoutes(app: FastifyInstance, controller: ProductController): void {
  app.get('/api/products', (req, reply) => controller.list(req, reply));
  app.get('/api/products/:id', (req, reply) => controller.getById(req, reply));
  app.post('/api/products', (req, reply) => controller.create(req, reply));
  app.put('/api/products/:id', (req, reply) => controller.update(req, reply));
  app.delete('/api/products/:id', (req, reply) => controller.remove(req, reply));
}
