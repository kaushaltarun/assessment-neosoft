import mongoose, { Document, Schema, Model ,Types} from 'mongoose';
import bcrypt from 'bcrypt';
import {CreatedByRole, UserRole, UserType} from "../config/appContants"
export interface IUser extends Document {
  _id:Types.ObjectId;
  username: string;
  email: string;
  password: string;
  isDeleted:false;
  role:UserRole;
  mobileNo:String;
  reportTo:CreatedByRole;
  createdBy:CreatedByRole;
  comparePassword(candidatePassword: string): Promise<boolean>;
}

const UserSchema: Schema<IUser> = new Schema<IUser>(
  {
    email: {
      type: String,
    },
    password: {
      type: String,
    },
    mobileNo:{type:String},
    role:{type:String, enum: Object.values(UserRole)},
    createdBy:{type:String,enum: Object.values(CreatedByRole),default:CreatedByRole.ADMIN},
    reportTo:{
      pm:{type: Schema.Types.ObjectId, ref: 'users'},
      admin:{type: Schema.Types.ObjectId, ref: 'admins'}
    },
    isDeleted:{
     type:Boolean,
     default:false
    }
  },
  {
    timestamps: true,
  }
);


UserSchema.pre<IUser>('save', async function (next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});


UserSchema.methods.comparePassword = function (
  candidatePassword: string
): Promise<boolean> {
  return bcrypt.compare(candidatePassword, this.password);
};

const User: Model<IUser> = mongoose.model<IUser>('users', UserSchema);

export default User;
