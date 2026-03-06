import { IProductIngredientRepository } from '../../../domain/repositories/IProductIngredientRepository';
import { ProductIngredient, UpdateProductIngredientDTO } from '../../../domain/entities/ProductIngredient';

export class UpdateProductIngredient {
  constructor(
    private readonly productIngredientRepository: IProductIngredientRepository,
  ) {}

  async execute(id: number, data: UpdateProductIngredientDTO): Promise<ProductIngredient> {
    if (data.quantity <= 0) {
      throw new Error('Quantity must be greater than zero');
    }

    const updated = await this.productIngredientRepository.update(id, data);
    if (!updated) {
      throw new Error(`Product ingredient with id ${id} not found`);
    }
    return updated;
  }
}
