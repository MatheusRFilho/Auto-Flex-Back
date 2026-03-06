import { FastifyRequest, FastifyReply } from 'fastify';
import { ListRawMaterials } from '../../../application/use-cases/raw-materials/ListRawMaterials';
import { GetRawMaterial } from '../../../application/use-cases/raw-materials/GetRawMaterial';
import { CreateRawMaterial } from '../../../application/use-cases/raw-materials/CreateRawMaterial';
import { UpdateRawMaterial } from '../../../application/use-cases/raw-materials/UpdateRawMaterial';
import { DeleteRawMaterial } from '../../../application/use-cases/raw-materials/DeleteRawMaterial';
import {
  createRawMaterialSchema,
  updateRawMaterialSchema,
  rawMaterialIdParamSchema,
} from '../schemas/rawMaterialSchemas';

export class RawMaterialController {
  constructor(
    private readonly listRawMaterials: ListRawMaterials,
    private readonly getRawMaterial: GetRawMaterial,
    private readonly createRawMaterial: CreateRawMaterial,
    private readonly updateRawMaterial: UpdateRawMaterial,
    private readonly deleteRawMaterial: DeleteRawMaterial,
  ) {}

  async list(request: FastifyRequest, reply: FastifyReply): Promise<void> {
    const rawMaterials = await this.listRawMaterials.execute();
    reply.send(rawMaterials);
  }

  async getById(request: FastifyRequest, reply: FastifyReply): Promise<void> {
    const { id } = rawMaterialIdParamSchema.parse(request.params);
    const rawMaterial = await this.getRawMaterial.execute(id);
    reply.send(rawMaterial);
  }

  async create(request: FastifyRequest, reply: FastifyReply): Promise<void> {
    const data = createRawMaterialSchema.parse(request.body);
    const rawMaterial = await this.createRawMaterial.execute(data);
    reply.status(201).send(rawMaterial);
  }

  async update(request: FastifyRequest, reply: FastifyReply): Promise<void> {
    const { id } = rawMaterialIdParamSchema.parse(request.params);
    const data = updateRawMaterialSchema.parse(request.body);
    const rawMaterial = await this.updateRawMaterial.execute(id, data);
    reply.send(rawMaterial);
  }

  async remove(request: FastifyRequest, reply: FastifyReply): Promise<void> {
    const { id } = rawMaterialIdParamSchema.parse(request.params);
    await this.deleteRawMaterial.execute(id);
    reply.status(204).send();
  }
}
