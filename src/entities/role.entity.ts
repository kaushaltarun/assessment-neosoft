import { Column, Entity,OneToMany} from 'typeorm';
import { IRole } from "../interface/role.interface";
import {AppBaseEntity} from "./base.entity";
import { UserRole } from "../config/constants";
import { User } from './user.entity';


@Entity('roles')
export class Role extends AppBaseEntity implements IRole{
    @Column({
    type: "enum",
    enum: UserRole,
    unique: true,
  })
  name!: UserRole;

  @OneToMany(() => User, (user) => user.role)
  users!: User[];

  @Column({type: "boolean", default: false })
  isDeleted!: boolean;

}
