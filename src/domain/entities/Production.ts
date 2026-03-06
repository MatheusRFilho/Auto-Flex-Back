export interface ProductionSuggestionItem {
  productId: number;
  productName: string;
  productPrice: number;
  quantity: number;
  subtotal: number;
}

export interface ProductionSuggestion {
  items: ProductionSuggestionItem[];
  totalValue: number;
}
