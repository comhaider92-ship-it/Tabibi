import { MigrationInterface, QueryRunner } from 'typeorm';
export class ExpandMedicalFacilityTypes1734700000000 implements MigrationInterface {
 name='ExpandMedicalFacilityTypes1734700000000';
 public async up(q:QueryRunner):Promise<void>{
  await q.query(`ALTER TABLE medical_facilities DROP CONSTRAINT IF EXISTS "medical_facilities_facilityType_check"`);
  await q.query(`ALTER TABLE facility_services ADD COLUMN "departmentName" varchar(120)`);
  await q.query(`ALTER TABLE medical_facilities ADD CONSTRAINT "medical_facilities_facilityType_check" CHECK ("facilityType" IN ('laboratory','radiology','diagnostics','imaging','hospital','clinic','medical_center','pharmacy'))`);
 }
 public async down(q:QueryRunner):Promise<void>{
  await q.query(`ALTER TABLE facility_services DROP COLUMN IF EXISTS "departmentName"`);
  await q.query(`UPDATE medical_facilities SET "facilityType"='diagnostics' WHERE "facilityType" IN ('clinic','medical_center','pharmacy')`);
  await q.query(`ALTER TABLE medical_facilities DROP CONSTRAINT IF EXISTS "medical_facilities_facilityType_check"`);
  await q.query(`ALTER TABLE medical_facilities ADD CONSTRAINT "medical_facilities_facilityType_check" CHECK ("facilityType" IN ('laboratory','radiology','diagnostics','imaging','hospital'))`);
 }
}
