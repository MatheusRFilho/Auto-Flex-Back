import { IRawMaterialRepository } from '../../../domain/repositories/IRawMaterialRepository';
import { RawMaterial, UpdateRawMaterialDTO } from '../../../domain/entities/RawMaterial';

export class UpdateRawMaterial {
  constructor(private readonly rawMaterialRepository: IRawMaterialRepository) {}

  async execute(id: number, data: UpdateRawMaterialDTO): Promise<RawMaterial> {
    if (data.name !== undefined && data.name.trim() === '') {
      throw new Error('Raw material name cannot be empty');
    }
    if (data.stockQuantity !== undefined && data.stockQuantity < 0) {
      throw new Error('Stock quantity must be a non-negative number');
    }

    const updated = await this.rawMaterialRepository.update(id, {
      ...(data.name !== undefined && { name: data.name.trim() }),
      ...(data.stockQuantity !== undefined && { stockQuantity: data.stockQuantity }),
    });

    if (!updated) {
      throw new Error(`Raw material with id ${id} not found`);
    }
    return updated;
  }
}
