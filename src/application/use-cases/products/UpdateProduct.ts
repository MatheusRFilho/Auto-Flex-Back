import { IProductRepository } from '../../../domain/repositories/IProductRepository';
import { Product, UpdateProductDTO } from '../../../domain/entities/Product';

export class UpdateProduct {
  constructor(private readonly productRepository: IProductRepository) {}

  async execute(id: number, data: UpdateProductDTO): Promise<Product> {
    if (data.name !== undefined && data.name.trim() === '') {
      throw new Error('Product name cannot be empty');
    }
    if (data.price !== undefined && data.price < 0) {
      throw new Error('Product price must be a non-negative number');
    }

    const updated = await this.productRepository.update(id, {
      ...(data.name !== undefined && { name: data.name.trim() }),
      ...(data.price !== undefined && { price: data.price }),
    });

    if (!updated) {
      throw new Error(`Product with id ${id} not found`);
    }
    return updated;
  }
}
