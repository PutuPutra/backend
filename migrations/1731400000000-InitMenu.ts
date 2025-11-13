import { MigrationInterface, QueryRunner } from 'typeorm';

export class InitMenu1731400000000 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE "closure_menu" ("ancestor" uuid NOT NULL, "descendant" uuid NOT NULL, CONSTRAINT "PK_closure_menu" PRIMARY KEY ("ancestor", "descendant"))
    `);
    await queryRunner.query(`
      CREATE TABLE "menu" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "name" character varying NOT NULL, "systemCode" character varying, "parentData" character varying, "depth" integer NOT NULL DEFAULT 0, "sortOrder" integer NOT NULL DEFAULT 0, "parentId" uuid, CONSTRAINT "PK_menu_id" PRIMARY KEY ("id"))
    `);
    await queryRunner.query(`
      ALTER TABLE "menu" ADD CONSTRAINT "FK_menu_parentId" FOREIGN KEY ("parentId") REFERENCES "menu"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
    `);
    // Add indexes if needed
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "menu"`);
    await queryRunner.query(`DROP TABLE "closure_menu"`);
  }
}
