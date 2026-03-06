import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
} from 'typeorm';
import { ProductIngredientEntity } from './ProductIngredientEntity';

@Entity('products')
export class ProductEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', length: 255 })
  name!: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  price!: number;

  @OneToMany(() => ProductIngredientEntity, (ingredient) => ingredient.product, {
    cascade: true,
  })
  ingredients!: ProductIngredientEntity[];
}
