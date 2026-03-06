import { FastifyRequest, FastifyReply } from 'fastify';
import { GetProductionSuggestion } from '../../../application/use-cases/production/GetProductionSuggestion';

export class ProductionController {
  constructor(
    private readonly getProductionSuggestion: GetProductionSuggestion,
  ) {}

  async getSuggestion(request: FastifyRequest, reply: FastifyReply): Promise<void> {
    const suggestion = await this.getProductionSuggestion.execute();
    reply.send(suggestion);
  }
}
