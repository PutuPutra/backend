"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InitMenu1731400000000 = void 0;
class InitMenu1731400000000 {
    async up(queryRunner) {
        await queryRunner.query(`
      CREATE TABLE "closure_menu" ("ancestor" uuid NOT NULL, "descendant" uuid NOT NULL, CONSTRAINT "PK_closure_menu" PRIMARY KEY ("ancestor", "descendant"))
    `);
        await queryRunner.query(`
      CREATE TABLE "menu" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "name" character varying NOT NULL, "systemCode" character varying, "parentData" character varying, "depth" integer NOT NULL DEFAULT 0, "sortOrder" integer NOT NULL DEFAULT 0, "parentId" uuid, CONSTRAINT "PK_menu_id" PRIMARY KEY ("id"))
    `);
        await queryRunner.query(`
      ALTER TABLE "menu" ADD CONSTRAINT "FK_menu_parentId" FOREIGN KEY ("parentId") REFERENCES "menu"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
    `);
    }
    async down(queryRunner) {
        await queryRunner.query(`DROP TABLE "menu"`);
        await queryRunner.query(`DROP TABLE "closure_menu"`);
    }
}
exports.InitMenu1731400000000 = InitMenu1731400000000;
//# sourceMappingURL=1731400000000-InitMenu.js.map