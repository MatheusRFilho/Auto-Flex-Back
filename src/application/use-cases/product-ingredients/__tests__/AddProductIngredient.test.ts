import { AddProductIngredient } from '../AddProductIngredient';
import { IProductIngredientRepository } from '../../../../domain/repositories/IProductIngredientRepository';
import { IProductRepository } from '../../../../domain/repositories/IProductRepository';
import { IRawMaterialRepository } from '../../../../domain/repositories/IRawMaterialRepository';

const makeProductIngredientRepo = (): jest.Mocked<IProductIngredientRepository> => ({
  findByProductId: jest.fn(),
  findById: jest.fn(),
  findByProductAndRawMaterial: jest.fn(),
  create: jest.fn(),
  update: jest.fn(),
  delete: jest.fn(),
});

const makeProductRepo = (): jest.Mocked<IProductRepository> => ({
  findAll: jest.fn(),
  findById: jest.fn(),
  findAllWithIngredients: jest.fn(),
  create: jest.fn(),
  update: jest.fn(),
  delete: jest.fn(),
});

const makeRawMaterialRepo = (): jest.Mocked<IRawMaterialRepository> => ({
  findAll: jest.fn(),
  findById: jest.fn(),
  create: jest.fn(),
  update: jest.fn(),
  delete: jest.fn(),
});

describe('AddProductIngredient', () => {
  it('should add an ingredient to a product successfully', async () => {
    const ingredientRepo = makeProductIngredientRepo();
    const productRepo = makeProductRepo();
    const rawMaterialRepo = makeRawMaterialRepo();

    productRepo.findById.mockResolvedValue({ id: 1, name: 'Chair', price: 100 });
    rawMaterialRepo.findById.mockResolvedValue({ id: 2, name: 'Wood', stockQuantity: 50 });
    ingredientRepo.findByProductAndRawMaterial.mockResolvedValue(null);
    ingredientRepo.create.mockResolvedValue({ id: 10, productId: 1, rawMaterialId: 2, quantity: 3 });

    const useCase = new AddProductIngredient(ingredientRepo, productRepo, rawMaterialRepo);
    const result = await useCase.execute({ productId: 1, rawMaterialId: 2, quantity: 3 });

    expect(result).toEqual({ id: 10, productId: 1, rawMaterialId: 2, quantity: 3 });
  });

  it('should throw when quantity is zero or negative', async () => {
    const ingredientRepo = makeProductIngredientRepo();
    const productRepo = makeProductRepo();
    const rawMaterialRepo = makeRawMaterialRepo();

    const useCase = new AddProductIngredient(ingredientRepo, productRepo, rawMaterialRepo);

    await expect(
      useCase.execute({ productId: 1, rawMaterialId: 2, quantity: 0 }),
    ).rejects.toThrow('Quantity must be greater than zero');
  });

  it('should throw when product does not exist', async () => {
    const ingredientRepo = makeProductIngredientRepo();
    const productRepo = makeProductRepo();
    const rawMaterialRepo = makeRawMaterialRepo();

    productRepo.findById.mockResolvedValue(null);

    const useCase = new AddProductIngredient(ingredientRepo, productRepo, rawMaterialRepo);

    await expect(
      useCase.execute({ productId: 99, rawMaterialId: 1, quantity: 2 }),
    ).rejects.toThrow('Product with id 99 not found');
  });

  it('should throw when raw material does not exist', async () => {
    const ingredientRepo = makeProductIngredientRepo();
    const productRepo = makeProductRepo();
    const rawMaterialRepo = makeRawMaterialRepo();

    productRepo.findById.mockResolvedValue({ id: 1, name: 'Chair', price: 100 });
    rawMaterialRepo.findById.mockResolvedValue(null);

    const useCase = new AddProductIngredient(ingredientRepo, productRepo, rawMaterialRepo);

    await expect(
      useCase.execute({ productId: 1, rawMaterialId: 99, quantity: 2 }),
    ).rejects.toThrow('Raw material with id 99 not found');
  });

  it('should throw when association already exists', async () => {
    const ingredientRepo = makeProductIngredientRepo();
    const productRepo = makeProductRepo();
    const rawMaterialRepo = makeRawMaterialRepo();

    productRepo.findById.mockResolvedValue({ id: 1, name: 'Chair', price: 100 });
    rawMaterialRepo.findById.mockResolvedValue({ id: 2, name: 'Wood', stockQuantity: 50 });
    ingredientRepo.findByProductAndRawMaterial.mockResolvedValue({
      id: 5,
      productId: 1,
      rawMaterialId: 2,
      quantity: 1,
    });

    const useCase = new AddProductIngredient(ingredientRepo, productRepo, rawMaterialRepo);

    await expect(
      useCase.execute({ productId: 1, rawMaterialId: 2, quantity: 3 }),
    ).rejects.toThrow('already associated');
  });
});
