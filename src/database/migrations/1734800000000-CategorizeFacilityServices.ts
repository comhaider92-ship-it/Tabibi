import { MigrationInterface, QueryRunner } from 'typeorm';
export class CategorizeFacilityServices1734800000000 implements MigrationInterface {
 name='CategorizeFacilityServices1734800000000';
 public async up(queryRunner:QueryRunner):Promise<void>{
  await queryRunner.query(`ALTER TABLE "facility_services" ADD COLUMN "category" varchar(24) NOT NULL DEFAULT 'other'`);
  await queryRunner.query(`ALTER TABLE "facility_services" ADD CONSTRAINT "ck_facility_services_category" CHECK ("category" IN ('department','laboratory','analysis','radiology','mri','ct','ultrasound','pharmacy','emergency','surgery','other'))`);
 }
 public async down(queryRunner:QueryRunner):Promise<void>{
  await queryRunner.query(`ALTER TABLE "facility_services" DROP CONSTRAINT IF EXISTS "ck_facility_services_category"`);
  await queryRunner.query(`ALTER TABLE "facility_services" DROP COLUMN IF EXISTS "category"`);
 }
}
