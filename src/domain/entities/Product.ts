export interface Product {
  id: number;
  name: string;
  price: number;
  ingredients?: ProductIngredientRef[];
}

export interface ProductIngredientRef {
  id: number;
  rawMaterialId: number;
  rawMaterialName: string;
  quantity: number;
}

export interface CreateProductDTO {
  name: string;
  price: number;
}

export interface UpdateProductDTO {
  name?: string;
  price?: number;
}
