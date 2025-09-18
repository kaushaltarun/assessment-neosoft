import mongoose, { Document, Schema, Model,Types } from 'mongoose';
import bcrypt from 'bcrypt';

export interface IAdmin extends Document {
  _id:Types.ObjectId;
  username: string;
  email: string;
  password: string;
  isVerified:false;
  isDeleted:false;
  comparePassword(candidatePassword: string): Promise<boolean>;
}

const adminSchema: Schema<IAdmin> = new Schema<IAdmin>(
  {
    username: {
      type: String,
    },
    email: {
      type: String,
      required: true,
    },
    password: {
      type: String,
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


adminSchema.pre<IAdmin>('save', async function (next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});


adminSchema.methods.comparePassword = function (
  candidatePassword: string
): Promise<boolean> {
  return bcrypt.compare(candidatePassword, this.password);
};

const Admin: Model<IAdmin> = mongoose.model<IAdmin>('admins', adminSchema);

export default Admin;
