import { IProductIngredientRepository } from '../../../domain/repositories/IProductIngredientRepository';
import { IProductRepository } from '../../../domain/repositories/IProductRepository';
import { IRawMaterialRepository } from '../../../domain/repositories/IRawMaterialRepository';
import { ProductIngredient, CreateProductIngredientDTO } from '../../../domain/entities/ProductIngredient';

export class AddProductIngredient {
  constructor(
    private readonly productIngredientRepository: IProductIngredientRepository,
    private readonly productRepository: IProductRepository,
    private readonly rawMaterialRepository: IRawMaterialRepository,
  ) {}

  async execute(data: CreateProductIngredientDTO): Promise<ProductIngredient> {
    if (data.quantity <= 0) {
      throw new Error('Quantity must be greater than zero');
    }

    const product = await this.productRepository.findById(data.productId);
    if (!product) {
      throw new Error(`Product with id ${data.productId} not found`);
    }

    const rawMaterial = await this.rawMaterialRepository.findById(data.rawMaterialId);
    if (!rawMaterial) {
      throw new Error(`Raw material with id ${data.rawMaterialId} not found`);
    }

    const existing = await this.productIngredientRepository.findByProductAndRawMaterial(
      data.productId,
      data.rawMaterialId,
    );
    if (existing) {
      throw new Error(
        `Raw material ${data.rawMaterialId} is already associated with product ${data.productId}`,
      );
    }

    return this.productIngredientRepository.create(data);
  }
}
