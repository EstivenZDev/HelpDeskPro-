import { Schema, model, Model, Types } from "mongoose";


const commentSchema = new Schema({
  ticketId: {
    type: Types.ObjectId,
    ref: "tickets",     
    required: true
  },
  author: {
    type: Types.ObjectId,
    ref: "users",        
    required: true
  },
  message: {
    type: String,
    required: true
  }
}, { versionKey: false, timestamps: true });

// Utiliza un patrón singleton para garantizar que solo se compile una instancia del modelo
// eslint-disable-next-line @typescript-eslint/no-explicit-any
let CommentModel: Model<any>;



try {

    CommentModel = model("comments");
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
} catch (error) {

    CommentModel = model("comments", commentSchema);
}



export default CommentModel;