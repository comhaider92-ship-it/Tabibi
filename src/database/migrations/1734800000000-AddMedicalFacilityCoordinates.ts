import { MigrationInterface, QueryRunner } from 'typeorm';
export class AddMedicalFacilityCoordinates1734800000000 implements MigrationInterface {
 name='AddMedicalFacilityCoordinates1734800000000';
 public async up(q:QueryRunner):Promise<void>{
  await q.query(`ALTER TABLE medical_facilities ADD COLUMN "latitude" numeric(10,7)`);
  await q.query(`ALTER TABLE medical_facilities ADD COLUMN "longitude" numeric(10,7)`);
  await q.query(`ALTER TABLE doctor_profiles ADD COLUMN "latitude" numeric(10,7)`);
  await q.query(`ALTER TABLE doctor_profiles ADD COLUMN "longitude" numeric(10,7)`);
 }
 public async down(q:QueryRunner):Promise<void>{
  await q.query(`ALTER TABLE medical_facilities DROP COLUMN IF EXISTS "longitude"`);
  await q.query(`ALTER TABLE medical_facilities DROP COLUMN IF EXISTS "latitude"`);
  await q.query(`ALTER TABLE doctor_profiles DROP COLUMN IF EXISTS "longitude"`);
  await q.query(`ALTER TABLE doctor_profiles DROP COLUMN IF EXISTS "latitude"`);
 }
}
