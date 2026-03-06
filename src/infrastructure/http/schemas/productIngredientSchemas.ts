import { z } from 'zod';

export const addProductIngredientSchema = z.object({
  rawMaterialId: z.number().int().positive('Raw material ID must be a positive integer'),
  quantity: z.number().positive('Quantity must be greater than zero'),
});

export const updateProductIngredientSchema = z.object({
  quantity: z.number().positive('Quantity must be greater than zero'),
});

export const productIngredientParamsSchema = z.object({
  id: z.coerce.number().int().positive(),
  ingredientId: z.coerce.number().int().positive(),
});

export const productIdParamSchema = z.object({
  id: z.coerce.number().int().positive(),
});

export type AddProductIngredientInput = z.infer<typeof addProductIngredientSchema>;
export type UpdateProductIngredientInput = z.infer<typeof updateProductIngredientSchema>;
