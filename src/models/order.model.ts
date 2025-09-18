import mongoose, { Document, Schema, Model,Types } from 'mongoose';
import bcrypt from 'bcrypt';
import { CreatedByRole } from '../config/appContants';

export interface IOrder extends Document {
  _id:Types.ObjectId;
  title:string;
  client: Types.ObjectId;
  createdBy:CreatedByRole;
  admin:Types.ObjectId;
  checklist:Types.ObjectId;
  pm:Types.ObjectId;
  im:Types.ObjectId;
  checklistAnswer:Types.ObjectId;
  status:string;
  isDeleted:false;
}

const orderSchema: Schema<IOrder> = new Schema<IOrder>(
  {
    title:{type:String},
    client: {
      type: Schema.Types.ObjectId, ref: 'users'
    },
    checklist:{
      type: Schema.Types.ObjectId, ref: 'checklist'
    },
    createdBy: {
      type: String,
      enum: Object.values(CreatedByRole)
    },
    admin:{
       type: Schema.Types.ObjectId, ref: 'admins'
    },
    pm:{
      type: Schema.Types.ObjectId, ref: 'users'
    },   
    im:{
       type: Schema.Types.ObjectId, ref: 'users'
    }, 
    status: {
      type: String,
       enum: ['created','in-progress','approved','rejected','completed'], 
       default: 'created'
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


const Order: Model<IOrder> = mongoose.model<IOrder>('orders', orderSchema);

export default Order;
