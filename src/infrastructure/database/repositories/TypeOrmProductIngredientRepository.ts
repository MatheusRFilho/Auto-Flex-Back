import { Repository, DataSource } from 'typeorm';
import { IProductIngredientRepository } from '../../../domain/repositories/IProductIngredientRepository';
import {
  ProductIngredient,
  CreateProductIngredientDTO,
  UpdateProductIngredientDTO,
} from '../../../domain/entities/ProductIngredient';
import { ProductIngredientEntity } from '../entities/ProductIngredientEntity';

export class TypeOrmProductIngredientRepository implements IProductIngredientRepository {
  private readonly repository: Repository<ProductIngredientEntity>;

  constructor(dataSource: DataSource) {
    this.repository = dataSource.getRepository(ProductIngredientEntity);
  }

  async findByProductId(productId: number): Promise<ProductIngredient[]> {
    const entities = await this.repository.find({
      where: { productId },
      relations: { rawMaterial: true },
    });
    return entities.map(this.toProductIngredient);
  }

  async findById(id: number): Promise<ProductIngredient | null> {
    const entity = await this.repository.findOne({ where: { id } });
    return entity ? this.toProductIngredient(entity) : null;
  }

  async findByProductAndRawMaterial(
    productId: number,
    rawMaterialId: number,
  ): Promise<ProductIngredient | null> {
    const entity = await this.repository.findOne({
      where: { productId, rawMaterialId },
    });
    return entity ? this.toProductIngredient(entity) : null;
  }

  async create(data: CreateProductIngredientDTO): Promise<ProductIngredient> {
    const entity = this.repository.create({
      productId: data.productId,
      rawMaterialId: data.rawMaterialId,
      quantity: data.quantity,
    });
    const saved = await this.repository.save(entity);
    return this.toProductIngredient(saved);
  }

  async update(id: number, data: UpdateProductIngredientDTO): Promise<ProductIngredient | null> {
    const entity = await this.repository.findOne({ where: { id } });
    if (!entity) return null;

    entity.quantity = data.quantity;
    const saved = await this.repository.save(entity);
    return this.toProductIngredient(saved);
  }

  async delete(id: number): Promise<boolean> {
    const result = await this.repository.delete(id);
    return (result.affected ?? 0) > 0;
  }

  private toProductIngredient(entity: ProductIngredientEntity): ProductIngredient {
    return {
      id: entity.id,
      productId: entity.productId,
      rawMaterialId: entity.rawMaterialId,
      quantity: Number(entity.quantity),
    };
  }
}
