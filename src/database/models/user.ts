import { Schema, model, Model } from "mongoose";



const userSchema = new Schema({
    document: {
        type: String,
        unique: true,
        required: true
    },
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        unique: true,
        required: true
    },
    password: {
        type: String,
        required: false
    },
    role: {
        type: String,
        enum: ["client", "agent"], // ← aquí está la forma correcta
        required: true
    }
}, { versionKey: false });

// Utiliza un patrón singleton para garantizar que solo se compile una instancia del modelo
// eslint-disable-next-line @typescript-eslint/no-explicit-any
let UserModel: Model<any>;



try {

    UserModel = model("users");
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
} catch (error) {

    UserModel = model("users", userSchema);
}



export default UserModel;