import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
} from 'typeorm';
import { ProductIngredientEntity } from './ProductIngredientEntity';

@Entity('raw_materials')
export class RawMaterialEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', length: 255 })
  name!: string;

  @Column({ type: 'decimal', precision: 10, scale: 4, name: 'stock_quantity' })
  stockQuantity!: number;

  @OneToMany(() => ProductIngredientEntity, (ingredient) => ingredient.rawMaterial)
  ingredients!: ProductIngredientEntity[];
}
