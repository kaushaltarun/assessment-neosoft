import mongoose, { Document, Schema, Model, Types } from 'mongoose';
import { CreatedByRole } from '../config/appContants';

export interface IChecklist extends Document {
  _id: Types.ObjectId;
  order: Types.ObjectId; 
  client:Types.ObjectId;     
  createdBy: CreatedByRole;          
  sections: Array<{
    question: string;
    answerType: "text" | "boolean" | "dropdown" | "multi-choice" | "image";
    options?: string[];   
    required: boolean;
    answer?: string | boolean | string[]; 
    imageUrl?: string;   
  }>;
  // status: "pending" | "in-progress" | "completed";
  isDeleted: boolean;
}

const checklistSchema: Schema<IChecklist> = new Schema<IChecklist>(
  {
    order: {
      type: Schema.Types.ObjectId,
      ref: 'orders',
    },
    client:{
      type: Schema.Types.ObjectId,
      ref: 'users',
    }, 
    createdBy: {
      type: String,
      enum: Object.values(CreatedByRole),
    },
    sections: [{
      question: { type: String, required: true },
      answerType: {
        type: String,
        enum: ["text", "boolean", "dropdown", "multi-choice", "image"],
        required: true,
      },
      options: [{ type: String }], 
      required: { type: Boolean, default: false },
      answer: { type: Schema.Types.Mixed },
      imageUrl: { type: String },
    }],
    // status: {
    // //   type: String,
    // //   enum: ["pending", "in-progress", "completed"],
    // //   default: "pending",
    // // },
    isDeleted: {        
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

const Checklist: Model<IChecklist> = mongoose.model<IChecklist>('checklists', checklistSchema);

export default Checklist;
