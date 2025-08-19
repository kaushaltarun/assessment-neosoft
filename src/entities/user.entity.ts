import { Column, Entity,BeforeInsert,BeforeUpdate,ManyToOne,OneToMany} from 'typeorm';
import { IUser } from "../interface/user.interface";
import { Role } from './role.entity';
import { Company } from './company.entity';
import {AppBaseEntity} from "./base.entity";
import * as bcrypt from "bcrypt";


@Entity('users')
export class User extends AppBaseEntity implements IUser{
  @Column()
  name!: string;

  @Column({ unique: true })
  email!: string;

  @Column()
  password!: string;

  @ManyToOne(() => Company, (company) => company.users)
  company!: Company;

  @ManyToOne(() => Role, (role) => role.users)
  role!: Role;

  @Column({type: "boolean", default: false})
  isDeleted!: boolean;

 @ManyToOne(() => User, (user) => user.createdUsers, { nullable: true })
  createdBy!: User;

  @OneToMany(() => User, (user) => user.createdBy)
  createdUsers!: User[];


  @BeforeInsert()
  @BeforeUpdate()
  async hashPassword() {
    if (this.password) {
      const saltRounds = 8;
      this.password = await bcrypt.hash(this.password, saltRounds);
    }
  }

  async comparePassword(plainPassword: string): Promise<boolean> {
    return bcrypt.compare(plainPassword, this.password);
  }

}
