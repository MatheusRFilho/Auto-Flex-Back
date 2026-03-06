import { IProductRepository } from '../../../domain/repositories/IProductRepository';
import { Product, CreateProductDTO } from '../../../domain/entities/Product';

export class CreateProduct {
  constructor(private readonly productRepository: IProductRepository) {}

  async execute(data: CreateProductDTO): Promise<Product> {
    if (!data.name || data.name.trim() === '') {
      throw new Error('Product name is required');
    }
    if (data.price == null || data.price < 0) {
      throw new Error('Product price must be a non-negative number');
    }
    return this.productRepository.create({
      name: data.name.trim(),
      price: data.price,
    });
  }
}
