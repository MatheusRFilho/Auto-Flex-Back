import { FastifyRequest, FastifyReply } from 'fastify';
import { ListProducts } from '../../../application/use-cases/products/ListProducts';
import { GetProduct } from '../../../application/use-cases/products/GetProduct';
import { CreateProduct } from '../../../application/use-cases/products/CreateProduct';
import { UpdateProduct } from '../../../application/use-cases/products/UpdateProduct';
import { DeleteProduct } from '../../../application/use-cases/products/DeleteProduct';
import {
  createProductSchema,
  updateProductSchema,
  productIdParamSchema,
} from '../schemas/productSchemas';

export class ProductController {
  constructor(
    private readonly listProducts: ListProducts,
    private readonly getProduct: GetProduct,
    private readonly createProduct: CreateProduct,
    private readonly updateProduct: UpdateProduct,
    private readonly deleteProduct: DeleteProduct,
  ) {}

  async list(request: FastifyRequest, reply: FastifyReply): Promise<void> {
    const products = await this.listProducts.execute();
    reply.send(products);
  }

  async getById(request: FastifyRequest, reply: FastifyReply): Promise<void> {
    const { id } = productIdParamSchema.parse(request.params);
    const product = await this.getProduct.execute(id);
    reply.send(product);
  }

  async create(request: FastifyRequest, reply: FastifyReply): Promise<void> {
    const data = createProductSchema.parse(request.body);
    const product = await this.createProduct.execute(data);
    reply.status(201).send(product);
  }

  async update(request: FastifyRequest, reply: FastifyReply): Promise<void> {
    const { id } = productIdParamSchema.parse(request.params);
    const data = updateProductSchema.parse(request.body);
    const product = await this.updateProduct.execute(id, data);
    reply.send(product);
  }

  async remove(request: FastifyRequest, reply: FastifyReply): Promise<void> {
    const { id } = productIdParamSchema.parse(request.params);
    await this.deleteProduct.execute(id);
    reply.status(204).send();
  }
}
