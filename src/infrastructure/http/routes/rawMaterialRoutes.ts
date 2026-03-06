import { FastifyInstance } from 'fastify';
import { RawMaterialController } from '../controllers/RawMaterialController';

export function rawMaterialRoutes(app: FastifyInstance, controller: RawMaterialController): void {
  app.get('/api/raw-materials', (req, reply) => controller.list(req, reply));
  app.get('/api/raw-materials/:id', (req, reply) => controller.getById(req, reply));
  app.post('/api/raw-materials', (req, reply) => controller.create(req, reply));
  app.put('/api/raw-materials/:id', (req, reply) => controller.update(req, reply));
  app.delete('/api/raw-materials/:id', (req, reply) => controller.remove(req, reply));
}
