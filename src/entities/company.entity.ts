import { Column, Entity,OneToMany} from 'typeorm';
import { ICompany } from "../interface/company.interface";
import {AppBaseEntity} from "./base.entity";
import { User } from './user.entity';



@Entity('companies')
export class Company extends AppBaseEntity implements ICompany{
  @Column()
  name!: string;

  @OneToMany(() => User, (user) => user.company)
  users!: User[];

  @Column({type: "boolean", default: false})
  isDeleted!: boolean;
}
