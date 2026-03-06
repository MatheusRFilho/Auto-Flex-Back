import { Repository, DataSource } from 'typeorm';
import { IRawMaterialRepository } from '../../../domain/repositories/IRawMaterialRepository';
import {
  RawMaterial,
  CreateRawMaterialDTO,
  UpdateRawMaterialDTO,
} from '../../../domain/entities/RawMaterial';
import { RawMaterialEntity } from '../entities/RawMaterialEntity';

export class TypeOrmRawMaterialRepository implements IRawMaterialRepository {
  private readonly repository: Repository<RawMaterialEntity>;

  constructor(dataSource: DataSource) {
    this.repository = dataSource.getRepository(RawMaterialEntity);
  }

  async findAll(): Promise<RawMaterial[]> {
    const entities = await this.repository.find();
    return entities.map(this.toRawMaterial);
  }

  async findById(id: number): Promise<RawMaterial | null> {
    const entity = await this.repository.findOne({ where: { id } });
    return entity ? this.toRawMaterial(entity) : null;
  }

  async create(data: CreateRawMaterialDTO): Promise<RawMaterial> {
    const entity = this.repository.create({
      name: data.name,
      stockQuantity: data.stockQuantity,
    });
    const saved = await this.repository.save(entity);
    return this.toRawMaterial(saved);
  }

  async update(id: number, data: UpdateRawMaterialDTO): Promise<RawMaterial | null> {
    const entity = await this.repository.findOne({ where: { id } });
    if (!entity) return null;

    Object.assign(entity, data);
    const saved = await this.repository.save(entity);
    return this.toRawMaterial(saved);
  }

  async delete(id: number): Promise<boolean> {
    const result = await this.repository.delete(id);
    return (result.affected ?? 0) > 0;
  }

  private toRawMaterial(entity: RawMaterialEntity): RawMaterial {
    return {
      id: entity.id,
      name: entity.name,
      stockQuantity: Number(entity.stockQuantity),
    };
  }
}
