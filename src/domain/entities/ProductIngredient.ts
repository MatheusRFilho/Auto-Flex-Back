export interface ProductIngredient {
  id: number;
  productId: number;
  rawMaterialId: number;
  quantity: number;
}

export interface CreateProductIngredientDTO {
  productId: number;
  rawMaterialId: number;
  quantity: number;
}

export interface UpdateProductIngredientDTO {
  quantity: number;
}
