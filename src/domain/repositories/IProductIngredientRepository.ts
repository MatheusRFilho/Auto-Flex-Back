import {
  ProductIngredient,
  CreateProductIngredientDTO,
  UpdateProductIngredientDTO,
} from '../entities/ProductIngredient';

export interface IProductIngredientRepository {
  findByProductId(productId: number): Promise<ProductIngredient[]>;
  findById(id: number): Promise<ProductIngredient | null>;
  findByProductAndRawMaterial(
    productId: number,
    rawMaterialId: number,
  ): Promise<ProductIngredient | null>;
  create(data: CreateProductIngredientDTO): Promise<ProductIngredient>;
  update(id: number, data: UpdateProductIngredientDTO): Promise<ProductIngredient | null>;
  delete(id: number): Promise<boolean>;
}
