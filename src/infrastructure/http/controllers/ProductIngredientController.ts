import { FastifyRequest, FastifyReply } from 'fastify';
import { ListProductIngredients } from '../../../application/use-cases/product-ingredients/ListProductIngredients';
import { AddProductIngredient } from '../../../application/use-cases/product-ingredients/AddProductIngredient';
import { UpdateProductIngredient } from '../../../application/use-cases/product-ingredients/UpdateProductIngredient';
import { RemoveProductIngredient } from '../../../application/use-cases/product-ingredients/RemoveProductIngredient';
import {
  addProductIngredientSchema,
  updateProductIngredientSchema,
  productIngredientParamsSchema,
  productIdParamSchema,
} from '../schemas/productIngredientSchemas';

export class ProductIngredientController {
  constructor(
    private readonly listProductIngredients: ListProductIngredients,
    private readonly addProductIngredient: AddProductIngredient,
    private readonly updateProductIngredient: UpdateProductIngredient,
    private readonly removeProductIngredient: RemoveProductIngredient,
  ) {}

  async list(request: FastifyRequest, reply: FastifyReply): Promise<void> {
    const { id } = productIdParamSchema.parse(request.params);
    const ingredients = await this.listProductIngredients.execute(id);
    reply.send(ingredients);
  }

  async add(request: FastifyRequest, reply: FastifyReply): Promise<void> {
    const { id } = productIdParamSchema.parse(request.params);
    const data = addProductIngredientSchema.parse(request.body);
    const ingredient = await this.addProductIngredient.execute({
      productId: id,
      rawMaterialId: data.rawMaterialId,
      quantity: data.quantity,
    });
    reply.status(201).send(ingredient);
  }

  async update(request: FastifyRequest, reply: FastifyReply): Promise<void> {
    const { ingredientId } = productIngredientParamsSchema.parse(request.params);
    const data = updateProductIngredientSchema.parse(request.body);
    const ingredient = await this.updateProductIngredient.execute(ingredientId, data);
    reply.send(ingredient);
  }

  async remove(request: FastifyRequest, reply: FastifyReply): Promise<void> {
    const { ingredientId } = productIngredientParamsSchema.parse(request.params);
    await this.removeProductIngredient.execute(ingredientId);
    reply.status(204).send();
  }
}
