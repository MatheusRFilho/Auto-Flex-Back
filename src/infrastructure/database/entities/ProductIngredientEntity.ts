import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { ProductEntity } from './ProductEntity';
import { RawMaterialEntity } from './RawMaterialEntity';

@Entity('product_ingredients')
export class ProductIngredientEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => ProductEntity, (product) => product.ingredients, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'product_id' })
  product!: ProductEntity;

  @Column({ name: 'product_id' })
  productId!: number;

  @ManyToOne(() => RawMaterialEntity, (rawMaterial) => rawMaterial.ingredients, {
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'raw_material_id' })
  rawMaterial!: RawMaterialEntity;

  @Column({ name: 'raw_material_id' })
  rawMaterialId!: number;

  @Column({ type: 'decimal', precision: 10, scale: 4 })
  quantity!: number;
}
