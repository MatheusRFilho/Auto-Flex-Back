import { IRawMaterialRepository } from '../../../domain/repositories/IRawMaterialRepository';
import { RawMaterial } from '../../../domain/entities/RawMaterial';

export class ListRawMaterials {
  constructor(private readonly rawMaterialRepository: IRawMaterialRepository) {}

  async execute(): Promise<RawMaterial[]> {
    return this.rawMaterialRepository.findAll();
  }
}
