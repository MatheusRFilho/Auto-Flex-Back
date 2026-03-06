export interface RawMaterial {
  id: number;
  name: string;
  stockQuantity: number;
}

export interface CreateRawMaterialDTO {
  name: string;
  stockQuantity: number;
}

export interface UpdateRawMaterialDTO {
  name?: string;
  stockQuantity?: number;
}
