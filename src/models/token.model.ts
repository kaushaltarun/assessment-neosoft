import mongoose, { Document, Schema } from 'mongoose';
import {
  TokenType,
  UserType,
  DeviceType,
} from '../config/appContants';


interface DeviceInfo {
  type: DeviceType;
  token?: string;
}


export interface IToken extends Document {
  client?: mongoose.Types.ObjectId;
  admin?: mongoose.Types.ObjectId;
  pm?: mongoose.Types.ObjectId;
  im?: mongoose.Types.ObjectId;
  expires: Date;
  token: string;
  role?: UserType;
  type: TokenType;
  device?: DeviceInfo;
  isDeleted: boolean;
  isVerified: boolean;
  blacklisted: boolean;
  createdAt: Date;
  updatedAt: Date;
}


const tokenSchema: Schema<IToken> = new mongoose.Schema(
  {
    client: { type: Schema.Types.ObjectId, ref: 'users' },
    admin: { type: Schema.Types.ObjectId, ref: 'admins' },
    pm: { type: Schema.Types.ObjectId, ref: 'users' },
    im:{type: Schema.Types.ObjectId, ref: 'users'},
    expires: { type: Date, required: true },
    token: { type: String, unique: true },
    role: {
      type: String,
      enum: Object.values(UserType),
    },
    type: {
      type: String,
      enum: Object.values(TokenType),
      required: true,
    },
    device: {
      type: {
        type: String,
        enum: Object.values(DeviceType),
      },
      token: { type: String },
    },
    isDeleted: { type: Boolean, default: false },
    isVerified: { type: Boolean, default: false },
    blacklisted: { type: Boolean, default: false },
  },
  {
    timestamps: true,
  }
);


const Token = mongoose.model<IToken>('tokens', tokenSchema);

export default Token;
