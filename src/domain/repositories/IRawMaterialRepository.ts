import { RawMaterial, CreateRawMaterialDTO, UpdateRawMaterialDTO } from '../entities/RawMaterial';

export interface IRawMaterialRepository {
  findAll(): Promise<RawMaterial[]>;
  findById(id: number): Promise<RawMaterial | null>;
  create(data: CreateRawMaterialDTO): Promise<RawMaterial>;
  update(id: number, data: UpdateRawMaterialDTO): Promise<RawMaterial | null>;
  delete(id: number): Promise<boolean>;
}
