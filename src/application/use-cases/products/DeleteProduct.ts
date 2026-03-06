import { IProductRepository } from '../../../domain/repositories/IProductRepository';

export class DeleteProduct {
  constructor(private readonly productRepository: IProductRepository) {}

  async execute(id: number): Promise<void> {
    const deleted = await this.productRepository.delete(id);
    if (!deleted) {
      throw new Error(`Product with id ${id} not found`);
    }
  }
}
