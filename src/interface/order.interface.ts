import {Types} from "mongoose";
import { IChecklist } from "../models/checklist.model";
export interface IOrder {
  title: string;
  client: Types.ObjectId; 
  pm: Types.ObjectId;
  im?: Types.ObjectId;
  checklisT?: string;
  createdBy: string;
  checklistSections:IChecklist
}

export interface IUpdateorder{
   id:Types.ObjectId,
   status:string
}

export interface IOrderRequest{
  id:Types.ObjectId
}