import { IProductRepository } from '../../../domain/repositories/IProductRepository';
import { IRawMaterialRepository } from '../../../domain/repositories/IRawMaterialRepository';
import { ProductionSuggestion, ProductionSuggestionItem } from '../../../domain/entities/Production';
import { Product } from '../../../domain/entities/Product';

export class GetProductionSuggestion {
  constructor(
    private readonly productRepository: IProductRepository,
    private readonly rawMaterialRepository: IRawMaterialRepository,
  ) {}

  async execute(): Promise<ProductionSuggestion> {
    const [products, rawMaterials] = await Promise.all([
      this.productRepository.findAllWithIngredients(),
      this.rawMaterialRepository.findAll(),
    ]);

    const availableStock = this.buildStockMap(rawMaterials);
    const sortedProducts = this.sortByPriceDescending(products);

    const items: ProductionSuggestionItem[] = [];

    for (const product of sortedProducts) {
      if (!product.ingredients || product.ingredients.length === 0) continue;

      const maxQuantity = this.calculateMaxProducible(product, availableStock);
      if (maxQuantity <= 0) continue;

      items.push({
        productId: product.id,
        productName: product.name,
        productPrice: product.price,
        quantity: maxQuantity,
        subtotal: product.price * maxQuantity,
      });

      this.consumeStock(product, maxQuantity, availableStock);
    }

    const totalValue = items.reduce((sum, item) => sum + item.subtotal, 0);

    return { items, totalValue };
  }

  private buildStockMap(rawMaterials: { id: number; stockQuantity: number }[]): Map<number, number> {
    return new Map(rawMaterials.map((rm) => [rm.id, rm.stockQuantity]));
  }

  private sortByPriceDescending(products: Product[]): Product[] {
    return [...products].sort((a, b) => b.price - a.price);
  }

  private calculateMaxProducible(product: Product, stock: Map<number, number>): number {
    let maxQuantity = Infinity;

    for (const ingredient of product.ingredients!) {
      const available = stock.get(ingredient.rawMaterialId) ?? 0;
      const canProduce = Math.floor(available / ingredient.quantity);
      maxQuantity = Math.min(maxQuantity, canProduce);
    }

    return maxQuantity === Infinity ? 0 : maxQuantity;
  }

  private consumeStock(
    product: Product,
    quantity: number,
    stock: Map<number, number>,
  ): void {
    for (const ingredient of product.ingredients!) {
      const current = stock.get(ingredient.rawMaterialId) ?? 0;
      stock.set(ingredient.rawMaterialId, current - ingredient.quantity * quantity);
    }
  }
}
