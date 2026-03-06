import { IRawMaterialRepository } from '../../../domain/repositories/IRawMaterialRepository';
import { RawMaterial } from '../../../domain/entities/RawMaterial';

export class GetRawMaterial {
  constructor(private readonly rawMaterialRepository: IRawMaterialRepository) {}

  async execute(id: number): Promise<RawMaterial> {
    const rawMaterial = await this.rawMaterialRepository.findById(id);
    if (!rawMaterial) {
      throw new Error(`Raw material with id ${id} not found`);
    }
    return rawMaterial;
  }
}
