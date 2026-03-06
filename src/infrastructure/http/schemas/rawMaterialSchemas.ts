import { z } from 'zod';

export const createRawMaterialSchema = z.object({
  name: z.string().min(1, 'Name is required').max(255),
  stockQuantity: z.number().nonnegative('Stock quantity must be non-negative'),
});

export const updateRawMaterialSchema = z.object({
  name: z.string().min(1).max(255).optional(),
  stockQuantity: z.number().nonnegative('Stock quantity must be non-negative').optional(),
}).refine((data) => Object.keys(data).length > 0, {
  message: 'At least one field must be provided',
});

export const rawMaterialIdParamSchema = z.object({
  id: z.coerce.number().int().positive(),
});

export type CreateRawMaterialInput = z.infer<typeof createRawMaterialSchema>;
export type UpdateRawMaterialInput = z.infer<typeof updateRawMaterialSchema>;
export type RawMaterialIdParam = z.infer<typeof rawMaterialIdParamSchema>;
