import { CreateRawMaterial } from '../CreateRawMaterial';
import { IRawMaterialRepository } from '../../../../domain/repositories/IRawMaterialRepository';

const makeRepository = (): jest.Mocked<IRawMaterialRepository> => ({
  findAll: jest.fn(),
  findById: jest.fn(),
  create: jest.fn(),
  update: jest.fn(),
  delete: jest.fn(),
});

describe('CreateRawMaterial', () => {
  it('should create a raw material successfully', async () => {
    const repo = makeRepository();
    repo.create.mockResolvedValue({ id: 1, name: 'Steel', stockQuantity: 100 });

    const useCase = new CreateRawMaterial(repo);
    const result = await useCase.execute({ name: 'Steel', stockQuantity: 100 });

    expect(result).toEqual({ id: 1, name: 'Steel', stockQuantity: 100 });
    expect(repo.create).toHaveBeenCalledWith({ name: 'Steel', stockQuantity: 100 });
  });

  it('should allow stockQuantity of zero', async () => {
    const repo = makeRepository();
    repo.create.mockResolvedValue({ id: 1, name: 'Iron', stockQuantity: 0 });

    const useCase = new CreateRawMaterial(repo);
    const result = await useCase.execute({ name: 'Iron', stockQuantity: 0 });

    expect(result.stockQuantity).toBe(0);
  });

  it('should throw when name is empty', async () => {
    const repo = makeRepository();
    const useCase = new CreateRawMaterial(repo);

    await expect(useCase.execute({ name: '', stockQuantity: 10 })).rejects.toThrow(
      'Raw material name is required',
    );
  });

  it('should throw when stockQuantity is negative', async () => {
    const repo = makeRepository();
    const useCase = new CreateRawMaterial(repo);

    await expect(useCase.execute({ name: 'Iron', stockQuantity: -5 })).rejects.toThrow(
      'Stock quantity must be a non-negative number',
    );
  });
});
