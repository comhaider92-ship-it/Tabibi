import { Column, CreateDateColumn, Entity, Index, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';

@Entity({name:'facility_practitioners'})
@Index('ix_facility_practitioners_facility_active',['facilityId','isActive'])
export class FacilityPractitioner {
 @PrimaryGeneratedColumn('uuid') id:string;
 @Column({type:'uuid'}) facilityId:string;
 @Column({type:'varchar',length:120}) fullName:string;
 @Column({type:'varchar',length:120}) specialty:string;
 @Column({type:'int',nullable:true}) consultationPriceIqd:number|null;
 @Column({type:'boolean',default:true}) isActive:boolean;
 @Column({type:'int',default:0}) sortOrder:number;
 @CreateDateColumn({type:'timestamptz'}) createdAt:Date;
 @UpdateDateColumn({type:'timestamptz'}) updatedAt:Date;
}
