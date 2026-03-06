import { FastifyInstance, FastifyError, FastifyRequest, FastifyReply } from 'fastify';
import { ZodError } from 'zod';

export function registerErrorHandler(app: FastifyInstance): void {
  app.setErrorHandler((error: FastifyError | Error, request: FastifyRequest, reply: FastifyReply) => {
    if (error instanceof ZodError) {
      reply.status(400).send({
        error: 'Validation Error',
        details: error.errors.map((e) => ({
          field: e.path.join('.'),
          message: e.message,
        })),
      });
      return;
    }

    const message = error.message ?? 'Internal Server Error';

    if (message.includes('not found')) {
      reply.status(404).send({ error: message });
      return;
    }

    if (message.includes('already associated') || message.includes('required') || message.includes('must be')) {
      reply.status(400).send({ error: message });
      return;
    }

    app.log.error(error);
    reply.status(500).send({ error: 'Internal Server Error' });
  });
}
