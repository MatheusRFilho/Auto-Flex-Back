import { FastifyInstance } from 'fastify';
import { ProductIngredientController } from '../controllers/ProductIngredientController';

export function productIngredientRoutes(
  app: FastifyInstance,
  controller: ProductIngredientController,
): void {
  app.get('/api/products/:id/ingredients', (req, reply) => controller.list(req, reply));
  app.post('/api/products/:id/ingredients', (req, reply) => controller.add(req, reply));
  app.put('/api/products/:id/ingredients/:ingredientId', (req, reply) =>
    controller.update(req, reply),
  );
  app.delete('/api/products/:id/ingredients/:ingredientId', (req, reply) =>
    controller.remove(req, reply),
  );
}
