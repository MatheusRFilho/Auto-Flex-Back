import { GetProductionSuggestion } from '../GetProductionSuggestion';
import { IProductRepository } from '../../../../domain/repositories/IProductRepository';
import { IRawMaterialRepository } from '../../../../domain/repositories/IRawMaterialRepository';
import { Product } from '../../../../domain/entities/Product';
import { RawMaterial } from '../../../../domain/entities/RawMaterial';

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

describe('GetProductionSuggestion', () => {
  it('should return empty suggestion when there are no products', async () => {
    const productRepo = makeProductRepo();
    const rawMaterialRepo = makeRawMaterialRepo();

    productRepo.findAllWithIngredients.mockResolvedValue([]);
    rawMaterialRepo.findAll.mockResolvedValue([{ id: 1, name: 'Steel', stockQuantity: 100 }]);

    const useCase = new GetProductionSuggestion(productRepo, rawMaterialRepo);
    const result = await useCase.execute();

    expect(result.items).toHaveLength(0);
    expect(result.totalValue).toBe(0);
  });

  it('should return empty suggestion when stock is insufficient', async () => {
    const productRepo = makeProductRepo();
    const rawMaterialRepo = makeRawMaterialRepo();

    const product: Product = {
      id: 1,
      name: 'Chair',
      price: 200,
      ingredients: [{ id: 1, rawMaterialId: 1, rawMaterialName: 'Wood', quantity: 5 }],
    };

    productRepo.findAllWithIngredients.mockResolvedValue([product]);
    rawMaterialRepo.findAll.mockResolvedValue([{ id: 1, name: 'Wood', stockQuantity: 4 }]);

    const useCase = new GetProductionSuggestion(productRepo, rawMaterialRepo);
    const result = await useCase.execute();

    expect(result.items).toHaveLength(0);
    expect(result.totalValue).toBe(0);
  });

  it('should suggest correct quantity for a single product', async () => {
    const productRepo = makeProductRepo();
    const rawMaterialRepo = makeRawMaterialRepo();

    const product: Product = {
      id: 1,
      name: 'Chair',
      price: 200,
      ingredients: [{ id: 1, rawMaterialId: 1, rawMaterialName: 'Wood', quantity: 3 }],
    };

    productRepo.findAllWithIngredients.mockResolvedValue([product]);
    rawMaterialRepo.findAll.mockResolvedValue([{ id: 1, name: 'Wood', stockQuantity: 10 }]);

    const useCase = new GetProductionSuggestion(productRepo, rawMaterialRepo);
    const result = await useCase.execute();

    expect(result.items).toHaveLength(1);
    expect(result.items[0].quantity).toBe(3); // floor(10/3) = 3
    expect(result.items[0].subtotal).toBe(600); // 3 * 200
    expect(result.totalValue).toBe(600);
  });

  it('should prioritize higher-priced products (greedy)', async () => {
    const productRepo = makeProductRepo();
    const rawMaterialRepo = makeRawMaterialRepo();

    const expensiveProduct: Product = {
      id: 1,
      name: 'Premium Chair',
      price: 500,
      ingredients: [{ id: 1, rawMaterialId: 1, rawMaterialName: 'Wood', quantity: 5 }],
    };

    const cheapProduct: Product = {
      id: 2,
      name: 'Basic Chair',
      price: 100,
      ingredients: [{ id: 2, rawMaterialId: 1, rawMaterialName: 'Wood', quantity: 3 }],
    };

    productRepo.findAllWithIngredients.mockResolvedValue([cheapProduct, expensiveProduct]);
    rawMaterialRepo.findAll.mockResolvedValue([{ id: 1, name: 'Wood', stockQuantity: 10 }]);

    const useCase = new GetProductionSuggestion(productRepo, rawMaterialRepo);
    const result = await useCase.execute();

    // Premium Chair: floor(10/5) = 2 units → consumes 10 wood → no stock left
    // Basic Chair: 0 units left
    expect(result.items).toHaveLength(1);
    expect(result.items[0].productId).toBe(1);
    expect(result.items[0].quantity).toBe(2);
    expect(result.totalValue).toBe(1000);
  });

  it('should handle multiple products sharing different raw materials', async () => {
    const productRepo = makeProductRepo();
    const rawMaterialRepo = makeRawMaterialRepo();

    const tableProduct: Product = {
      id: 1,
      name: 'Table',
      price: 300,
      ingredients: [
        { id: 1, rawMaterialId: 1, rawMaterialName: 'Wood', quantity: 4 },
        { id: 2, rawMaterialId: 2, rawMaterialName: 'Metal', quantity: 2 },
      ],
    };

    const shelfProduct: Product = {
      id: 2,
      name: 'Shelf',
      price: 150,
      ingredients: [{ id: 3, rawMaterialId: 1, rawMaterialName: 'Wood', quantity: 2 }],
    };

    const rawMaterials: RawMaterial[] = [
      { id: 1, name: 'Wood', stockQuantity: 12 },
      { id: 2, name: 'Metal', stockQuantity: 4 },
    ];

    productRepo.findAllWithIngredients.mockResolvedValue([shelfProduct, tableProduct]);
    rawMaterialRepo.findAll.mockResolvedValue(rawMaterials);

    const useCase = new GetProductionSuggestion(productRepo, rawMaterialRepo);
    const result = await useCase.execute();

    // Table (price=300 > Shelf price=150): floor(12/4)=3, floor(4/2)=2 → min=2 → 2 tables
    // Consumes: wood=12-8=4, metal=4-4=0
    // Shelf (price=150): floor(4/2)=2 → 2 shelves
    expect(result.items).toHaveLength(2);
    expect(result.items[0].productId).toBe(1); // Table first
    expect(result.items[0].quantity).toBe(2);
    expect(result.items[1].productId).toBe(2); // Shelf second
    expect(result.items[1].quantity).toBe(2);
    expect(result.totalValue).toBe(2 * 300 + 2 * 150); // 600 + 300 = 900
  });

  it('should skip products with no ingredients', async () => {
    const productRepo = makeProductRepo();
    const rawMaterialRepo = makeRawMaterialRepo();

    const product: Product = {
      id: 1,
      name: 'Ghost Product',
      price: 999,
      ingredients: [],
    };

    productRepo.findAllWithIngredients.mockResolvedValue([product]);
    rawMaterialRepo.findAll.mockResolvedValue([]);

    const useCase = new GetProductionSuggestion(productRepo, rawMaterialRepo);
    const result = await useCase.execute();

    expect(result.items).toHaveLength(0);
    expect(result.totalValue).toBe(0);
  });
});
