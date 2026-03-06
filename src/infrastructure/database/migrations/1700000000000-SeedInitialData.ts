import { MigrationInterface, QueryRunner } from 'typeorm';

export class SeedInitialData1700000000000 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    // Matérias-primas
    await queryRunner.query(`
      INSERT INTO raw_materials (name, stock_quantity) VALUES
        ('Madeira',       200.0000),
        ('Aço',           150.0000),
        ('Espuma',         80.0000),
        ('Tecido',        120.0000),
        ('Parafuso',     1000.0000),
        ('Tinta',          50.0000),
        ('Vidro',          60.0000),
        ('Plástico',      300.0000)
    `);

    // Produtos
    await queryRunner.query(`
      INSERT INTO products (name, price) VALUES
        ('Cadeira Executiva',   850.00),
        ('Mesa de Escritório', 1200.00),
        ('Estante',             650.00),
        ('Banco Simples',       320.00),
        ('Armário',            1800.00)
    `);

    // Associações produto → matérias-primas
    // Cadeira Executiva (id=1)
    await queryRunner.query(`
      INSERT INTO product_ingredients (product_id, raw_material_id, quantity) VALUES
        (1, 1, 5.0000),   -- 5 un. de Madeira
        (1, 3, 2.0000),   -- 2 un. de Espuma
        (1, 4, 1.5000),   -- 1.5 un. de Tecido
        (1, 5, 8.0000),   -- 8 un. de Parafuso
        (1, 6, 0.5000)    -- 0.5 un. de Tinta
    `);

    // Mesa de Escritório (id=2)
    await queryRunner.query(`
      INSERT INTO product_ingredients (product_id, raw_material_id, quantity) VALUES
        (2, 1, 12.0000),  -- 12 un. de Madeira
        (2, 2,  4.0000),  -- 4 un. de Aço
        (2, 5, 16.0000),  -- 16 un. de Parafuso
        (2, 6,  1.0000)   -- 1 un. de Tinta
    `);

    // Estante (id=3)
    await queryRunner.query(`
      INSERT INTO product_ingredients (product_id, raw_material_id, quantity) VALUES
        (3, 1, 18.0000),  -- 18 un. de Madeira
        (3, 5, 20.0000),  -- 20 un. de Parafuso
        (3, 6,  1.5000)   -- 1.5 un. de Tinta
    `);

    // Banco Simples (id=4)
    await queryRunner.query(`
      INSERT INTO product_ingredients (product_id, raw_material_id, quantity) VALUES
        (4, 1, 3.0000),   -- 3 un. de Madeira
        (4, 3, 1.0000),   -- 1 un. de Espuma
        (4, 4, 0.5000),   -- 0.5 un. de Tecido
        (4, 5, 4.0000)    -- 4 un. de Parafuso
    `);

    // Armário (id=5)
    await queryRunner.query(`
      INSERT INTO product_ingredients (product_id, raw_material_id, quantity) VALUES
        (5, 1, 30.0000),  -- 30 un. de Madeira
        (5, 2,  6.0000),  -- 6 un. de Aço
        (5, 5, 24.0000),  -- 24 un. de Parafuso
        (5, 6,  2.0000),  -- 2 un. de Tinta
        (5, 7,  2.0000)   -- 2 un. de Vidro
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DELETE FROM product_ingredients`);
    await queryRunner.query(`DELETE FROM products`);
    await queryRunner.query(`DELETE FROM raw_materials`);
  }
}
