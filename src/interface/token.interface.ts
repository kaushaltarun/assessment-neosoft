import { Document,Types } from 'mongoose';

export interface IToken {
  expires: Date;
  type: string;
  _id: Types.ObjectId;
  device?: {
    type?: string;
    token?: string;
  };
  role: string;
  token: string;
  admin?: Types.ObjectId;
  user?: Types.ObjectId;
}

export type TokenDocument = Document<Types.ObjectId, {}, IToken> & IToken;
