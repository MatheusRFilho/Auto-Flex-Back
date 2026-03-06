import { IRawMaterialRepository } from '../../../domain/repositories/IRawMaterialRepository';
import { RawMaterial, CreateRawMaterialDTO } from '../../../domain/entities/RawMaterial';

export class CreateRawMaterial {
  constructor(private readonly rawMaterialRepository: IRawMaterialRepository) {}

  async execute(data: CreateRawMaterialDTO): Promise<RawMaterial> {
    if (!data.name || data.name.trim() === '') {
      throw new Error('Raw material name is required');
    }
    if (data.stockQuantity == null || data.stockQuantity < 0) {
      throw new Error('Stock quantity must be a non-negative number');
    }
    return this.rawMaterialRepository.create({
      name: data.name.trim(),
      stockQuantity: data.stockQuantity,
    });
  }
}
