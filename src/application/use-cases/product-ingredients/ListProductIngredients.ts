import { IProductIngredientRepository } from '../../../domain/repositories/IProductIngredientRepository';
import { IProductRepository } from '../../../domain/repositories/IProductRepository';
import { ProductIngredient } from '../../../domain/entities/ProductIngredient';

export class ListProductIngredients {
  constructor(
    private readonly productIngredientRepository: IProductIngredientRepository,
    private readonly productRepository: IProductRepository,
  ) {}

  async execute(productId: number): Promise<ProductIngredient[]> {
    const product = await this.productRepository.findById(productId);
    if (!product) {
      throw new Error(`Product with id ${productId} not found`);
    }
    return this.productIngredientRepository.findByProductId(productId);
  }
}
