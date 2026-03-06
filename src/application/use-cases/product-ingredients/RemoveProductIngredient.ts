import { IProductIngredientRepository } from '../../../domain/repositories/IProductIngredientRepository';

export class RemoveProductIngredient {
  constructor(
    private readonly productIngredientRepository: IProductIngredientRepository,
  ) {}

  async execute(id: number): Promise<void> {
    const deleted = await this.productIngredientRepository.delete(id);
    if (!deleted) {
      throw new Error(`Product ingredient with id ${id} not found`);
    }
  }
}
