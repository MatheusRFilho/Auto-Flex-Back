import { Repository, DataSource } from 'typeorm';
import { IProductRepository } from '../../../domain/repositories/IProductRepository';
import { Product, CreateProductDTO, UpdateProductDTO } from '../../../domain/entities/Product';
import { ProductEntity } from '../entities/ProductEntity';

export class TypeOrmProductRepository implements IProductRepository {
  private readonly repository: Repository<ProductEntity>;

  constructor(dataSource: DataSource) {
    this.repository = dataSource.getRepository(ProductEntity);
  }

  async findAll(): Promise<Product[]> {
    const entities = await this.repository.find();
    return entities.map(this.toProduct);
  }

  async findById(id: number): Promise<Product | null> {
    const entity = await this.repository.findOne({ where: { id } });
    return entity ? this.toProduct(entity) : null;
  }

  async findAllWithIngredients(): Promise<Product[]> {
    const entities = await this.repository.find({
      relations: { ingredients: { rawMaterial: true } },
      order: { price: 'DESC' },
    });
    return entities.map(this.toProductWithIngredients);
  }

  async create(data: CreateProductDTO): Promise<Product> {
    const entity = this.repository.create({
      name: data.name,
      price: data.price,
    });
    const saved = await this.repository.save(entity);
    return this.toProduct(saved);
  }

  async update(id: number, data: UpdateProductDTO): Promise<Product | null> {
    const entity = await this.repository.findOne({ where: { id } });
    if (!entity) return null;

    Object.assign(entity, data);
    const saved = await this.repository.save(entity);
    return this.toProduct(saved);
  }

  async delete(id: number): Promise<boolean> {
    const result = await this.repository.delete(id);
    return (result.affected ?? 0) > 0;
  }

  private toProduct(entity: ProductEntity): Product {
    return {
      id: entity.id,
      name: entity.name,
      price: Number(entity.price),
    };
  }

  private toProductWithIngredients(entity: ProductEntity): Product {
    return {
      id: entity.id,
      name: entity.name,
      price: Number(entity.price),
      ingredients: entity.ingredients?.map((ing) => ({
        id: ing.id,
        rawMaterialId: ing.rawMaterialId,
        rawMaterialName: ing.rawMaterial?.name ?? '',
        quantity: Number(ing.quantity),
      })),
    };
  }
}
