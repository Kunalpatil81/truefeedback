import dbConnect from "@/lib/dbConnect";
import UserModel from "@/model/user.model";
import { Message } from "@/model/user.model";
import { create } from "domain";

export async function POST(request: Request) {
    await dbConnect();

    const { username, content } = await request.json();
    try {
        const user = await UserModel.findOne({ username });
        if (!user) {
            return Response.json(
                { success: false, message: "user not found" },
                { status: 404 },
            );
        }
        // is user accepting the message
        if (!user.isAcceptingMessage) {
            return Response.json(
                { success: false, message: "User is not accepting messages" },
                { status: 403 },
            );
        }

        const newMessage = { content, createdAt: new Date() };
        user.messages.push(newMessage as Message);
        await user.save();

        return Response.json(
            { success: true, message: "Message sent successfully" },
            { status: 200 },
        );
    } catch (error) {
        console.log("Error while sending message")
        return Response.json(
            { success: false, message: "Failed to send message" },
            { status: 500 },
        );
    }
}
