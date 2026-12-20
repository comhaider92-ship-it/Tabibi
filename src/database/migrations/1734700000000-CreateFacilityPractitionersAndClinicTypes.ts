import { MigrationInterface, QueryRunner } from 'typeorm';
export class CreateFacilityPractitionersAndClinicTypes1734700000000 implements MigrationInterface {
 name='CreateFacilityPractitionersAndClinicTypes1734700000000';
 public async up(queryRunner:QueryRunner):Promise<void>{
  await queryRunner.query(`ALTER TABLE medical_facilities DROP CONSTRAINT IF EXISTS "medical_facilities_facilityType_check"`);
  await queryRunner.query(`ALTER TABLE medical_facilities ADD CONSTRAINT "medical_facilities_facilityType_check" CHECK ("facilityType" IN ('laboratory','radiology','diagnostics','imaging','hospital','clinic','medical_center'))`);
  await queryRunner.query(`CREATE TABLE "facility_practitioners" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "facilityId" uuid NOT NULL, "fullName" varchar(120) NOT NULL, "specialty" varchar(120) NOT NULL, "consultationPriceIqd" integer, "isActive" boolean NOT NULL DEFAULT true, "sortOrder" integer NOT NULL DEFAULT 0, "createdAt" timestamptz NOT NULL DEFAULT now(), "updatedAt" timestamptz NOT NULL DEFAULT now(), CONSTRAINT "PK_facility_practitioners_id" PRIMARY KEY ("id"), CONSTRAINT "FK_facility_practitioners_facility" FOREIGN KEY ("facilityId") REFERENCES "medical_facilities"("id") ON DELETE CASCADE)`);
  await queryRunner.query(`CREATE INDEX "ix_facility_practitioners_facility_active" ON "facility_practitioners" ("facilityId","isActive")`);
 }
 public async down(queryRunner:QueryRunner):Promise<void>{
  await queryRunner.query(`DROP INDEX "ix_facility_practitioners_facility_active"`);
  await queryRunner.query(`DROP TABLE "facility_practitioners"`);
  await queryRunner.query(`ALTER TABLE medical_facilities DROP CONSTRAINT IF EXISTS "medical_facilities_facilityType_check"`);
  await queryRunner.query(`ALTER TABLE medical_facilities ADD CONSTRAINT "medical_facilities_facilityType_check" CHECK ("facilityType" IN ('laboratory','radiology','diagnostics','imaging','hospital'))`);
 }
}
