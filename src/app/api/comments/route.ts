import CommentModel from "@/database/models/comments";
import TicketModel from "@/database/models/ticket";
import UserModel from "@/database/models/user";
import { connectDB } from "@/lib/dbConnection";
import { sendEmail } from "@/services/emailService";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {

    try {

        const body = await request.json();

        const { message, author, ticketId } = body;

        if (!message || !author || !ticketId) {
            return NextResponse.json(
                { error: "Faltan campos requeridos" },
                { status: 400 }
            );
        }

        await connectDB();
        const newComment = new CommentModel({
            message,
            author,
            ticketId,

        });

        const saveComment = await newComment.save();

        const ticket = await TicketModel.findById(ticketId).populate('createdBy'); 

        if (!ticket) {
            return NextResponse.json(
                { error: "Ticket no encontrado" },
                { status: 404 }
            );
        }

        const client = ticket.createdBy
        console.log(client)

        await sendEmail(
            client,
            `Nuevo comentario en el ticket ${ticketId}`,
            `
    <div style="font-family: Arial, sans-serif; background-color: #fff; color: #333; padding: 20px; border-radius: 10px;">
        <h2 style="font-size: 24px; font-weight: bold; margin-bottom: 20px; color: #000;">Un agente comento tu ticket</h2>
        
        <div style="margin-bottom: 20px;">
            <strong style="font-size: 18px;">Mensaje:</strong>
            <p style="font-size: 16px; margin: 5px 0;">${message}</p>
        </div>

    </div>
    `
        );


        return NextResponse.json(
            {
                success: true,
                message: "comentario creado correctamente",
                data: saveComment,
            },
            { status: 201 }
        );
    } catch (error) {
        console.error("Error en POST /api/tickets:", error);
        return NextResponse.json(
            { error: "Error interno del servidor" },
            { status: 500 }
        );
    }
}


export async function GET(request: Request) {
    await connectDB();

    const { searchParams } = new URL(request.url);
    const ticketId = searchParams.get("ticketId");

    const query: { ticketId?: string } = {};
    if (ticketId) query.ticketId = ticketId;


    const comments = await CommentModel.find(query)
        .sort({ createdAt: 1 })
        .populate('author', 'name role email');

    return NextResponse.json(comments);
}
