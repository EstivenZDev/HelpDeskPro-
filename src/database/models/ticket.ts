import { Schema, model, Model } from "mongoose";



const ticketSchema = new Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    createdBy: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ["open", "in_progress", "closed"],
        required: false
    },
    priority: {
        type: String,
        enum: ["low","medium","high"], // ← aquí está la forma correcta
        required: true
    }
}, { versionKey: false, timestamps: true });

// Utiliza un patrón singleton para garantizar que solo se compile una instancia del modelo
// eslint-disable-next-line @typescript-eslint/no-explicit-any
let TicketModel: Model<any>;



try {

    TicketModel = model("tickets");
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
} catch (error) {

    TicketModel = model("tickets", ticketSchema);
}



export default TicketModel;