import { CreateProduct } from '../CreateProduct';
import { IProductRepository } from '../../../../domain/repositories/IProductRepository';

const makeRepository = (): jest.Mocked<IProductRepository> => ({
  findAll: jest.fn(),
  findById: jest.fn(),
  findAllWithIngredients: jest.fn(),
  create: jest.fn(),
  update: jest.fn(),
  delete: jest.fn(),
});

describe('CreateProduct', () => {
  it('should create a product successfully', async () => {
    const repo = makeRepository();
    repo.create.mockResolvedValue({ id: 1, name: 'Product A', price: 100 });

    const useCase = new CreateProduct(repo);
    const result = await useCase.execute({ name: 'Product A', price: 100 });

    expect(result).toEqual({ id: 1, name: 'Product A', price: 100 });
    expect(repo.create).toHaveBeenCalledWith({ name: 'Product A', price: 100 });
  });

  it('should trim the product name', async () => {
    const repo = makeRepository();
    repo.create.mockResolvedValue({ id: 1, name: 'Product A', price: 50 });

    const useCase = new CreateProduct(repo);
    await useCase.execute({ name: '  Product A  ', price: 50 });

    expect(repo.create).toHaveBeenCalledWith({ name: 'Product A', price: 50 });
  });

  it('should throw when name is empty', async () => {
    const repo = makeRepository();
    const useCase = new CreateProduct(repo);

    await expect(useCase.execute({ name: '', price: 10 })).rejects.toThrow(
      'Product name is required',
    );
    expect(repo.create).not.toHaveBeenCalled();
  });

  it('should throw when price is negative', async () => {
    const repo = makeRepository();
    const useCase = new CreateProduct(repo);

    await expect(useCase.execute({ name: 'Valid', price: -1 })).rejects.toThrow(
      'Product price must be a non-negative number',
    );
  });
});
