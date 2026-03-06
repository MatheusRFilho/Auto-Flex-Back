import { DeleteProduct } from '../DeleteProduct';
import { IProductRepository } from '../../../../domain/repositories/IProductRepository';

const makeRepository = (): jest.Mocked<IProductRepository> => ({
  findAll: jest.fn(),
  findById: jest.fn(),
  findAllWithIngredients: jest.fn(),
  create: jest.fn(),
  update: jest.fn(),
  delete: jest.fn(),
});

describe('DeleteProduct', () => {
  it('should delete an existing product', async () => {
    const repo = makeRepository();
    repo.delete.mockResolvedValue(true);

    const useCase = new DeleteProduct(repo);
    await expect(useCase.execute(1)).resolves.toBeUndefined();
    expect(repo.delete).toHaveBeenCalledWith(1);
  });

  it('should throw when product is not found', async () => {
    const repo = makeRepository();
    repo.delete.mockResolvedValue(false);

    const useCase = new DeleteProduct(repo);
    await expect(useCase.execute(99)).rejects.toThrow('Product with id 99 not found');
  });
});
