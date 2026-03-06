import { FastifyInstance } from 'fastify';
import { ProductionController } from '../controllers/ProductionController';

export function productionRoutes(app: FastifyInstance, controller: ProductionController): void {
  app.get('/api/production/suggestion', (req, reply) => controller.getSuggestion(req, reply));
}
