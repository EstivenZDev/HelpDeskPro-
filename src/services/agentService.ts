
import UserModel from "@/database/models/user";
import { connectDB } from "@/lib/dbConnection";

export const getAgentsEmails = async () => {
    await connectDB();
    const agents = await UserModel.find({ role: "agent" }).select("email");
    return agents.map((a) => a.email);
};
