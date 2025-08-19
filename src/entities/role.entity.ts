import { Column, Entity,OneToMany} from 'typeorm';
import { IRole } from "../interface/role.interface";
import {AppBaseEntity} from "./base.entity";
import { UserRole } from "../config/constants";
import { User } from './user.entity';


@Entity('roles')
export class Role extends AppBaseEntity implements IRole{
    @Column({
    unique: true,
  })
  name!:string;

  @OneToMany(() => User, (user) => user.role)
  users!: User[];

  @Column({type: "boolean", default: false })
  isDeleted!: boolean;

}
