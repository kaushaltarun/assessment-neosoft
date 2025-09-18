import mongoose, { Schema, Document, Types,Model } from "mongoose";
import { UserRole, UserType } from "../config/appContants";

export interface IChecklistAnswer extends Document {
  order: Types.ObjectId; 
  checklist: Types.ObjectId; 
  answers: {
    question: string;
    answerType: "text" | "boolean" | "dropdown" | "multi-choice" | "image";
    required: boolean;
    answer?: string | boolean | string[]; 
    imageUrl?: string; 
  }[];
  createdBy:UserType
  im: Types.ObjectId; // inspection manager who filled it
  createdAt: Date;
  updatedAt: Date;
}

const checklistAnswerSchema = new Schema<IChecklistAnswer>(
  {
    order: {
      type: Schema.Types.ObjectId,
      ref: "orders",
      required: true,
    },
    checklist: {
      type: Schema.Types.ObjectId,
      ref: "checklists", // snapshot of the checklist structure
      required: true,
    },
    answers: [
      {
        question: { type: String, required: true }, // store actual text (snapshot)
        answerType: {
          type: String,
          enum: ["text", "boolean", "dropdown", "multi-choice", "image"],
          required: true,
        },
        required: { type: Boolean, default: false },
        answer: {
          type: Schema.Types.Mixed, 
        },
        imageUrl: { type: String }, // optional for file uploads
      },
    ],
    createdBy:{type:String,enum:Object.values(UserType)},
    im: {
      type: Schema.Types.ObjectId,
      ref: "users", 
    },
  },
  { timestamps: true }
);


const ChecklistAnswer: Model<IChecklistAnswer> = mongoose.model<IChecklistAnswer>('checklistAnswers', checklistAnswerSchema);

export default ChecklistAnswer;
