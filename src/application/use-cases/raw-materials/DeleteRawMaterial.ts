import { IRawMaterialRepository } from '../../../domain/repositories/IRawMaterialRepository';

export class DeleteRawMaterial {
  constructor(private readonly rawMaterialRepository: IRawMaterialRepository) {}

  async execute(id: number): Promise<void> {
    const deleted = await this.rawMaterialRepository.delete(id);
    if (!deleted) {
      throw new Error(`Raw material with id ${id} not found`);
    }
  }
}
