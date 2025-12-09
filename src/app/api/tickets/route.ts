import TicketModel from "@/database/models/ticket";
import { connectDB } from "@/lib/dbConnection";
import { getAgentsEmails } from "@/services/agentService";
import { sendEmail } from "@/services/emailService";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {

    try {

        const body = await request.json();

        const { title, description, createdBy, priority } = body;


        if (!title || !description || !createdBy || !priority) {
            return NextResponse.json(
                { error: "Faltan campos requeridos" },
                { status: 400 }
            );
        }


        if (!["low", "medium", "high"].includes(priority)) {
            return NextResponse.json(
                { error: "Prioridad inválida" },
                { status: 400 }
            );
        }

        await connectDB();
        const newTicket = new TicketModel({
            title,
            description,
            createdBy,
            priority,
            status: "open",
        });

        const saveTicket = await newTicket.save();

        const agentsEmails = await getAgentsEmails()
        if (agentsEmails.length > 0) {
            await sendEmail(
                agentsEmails,
                `Nuevo ticket creado: ${title}`,
                `
    <div style="font-family: Arial, sans-serif; background-color: #fff; color: #333; padding: 20px; border-radius: 10px;">
        <h2 style="font-size: 24px; font-weight: bold; margin-bottom: 20px; color: #000;">Nuevo ticket creado</h2>
        
        <div style="margin-bottom: 20px;">
            <strong style="font-size: 18px;">Título:</strong>
            <p style="font-size: 16px; margin: 5px 0;">${title}</p>
        </div>

        <div style="margin-bottom: 20px;">
            <strong style="font-size: 18px;">Descripción:</strong>
            <p style="font-size: 16px; margin: 5px 0;">${description}</p>
        </div>

        <div style="margin-bottom: 20px;">
            <strong style="font-size: 18px;">Prioridad:</strong>
            <p style="font-size: 16px; margin: 5px 0;">${priority}</p>
        </div>

        <div style="margin-bottom: 20px;">
            <strong style="font-size: 18px;">Creado por:</strong>
            <p style="font-size: 16px; margin: 5px 0;">${createdBy}</p>
        </div>

    </div>
    `
            );
        }

        return NextResponse.json(
            {
                success: true,
                message: "Ticket creado correctamente",
                data: saveTicket,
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

    const query: any = {};

    // filtros opcionales
    const status = searchParams.get("status");
    const priority = searchParams.get("priority");
    const createdBy = searchParams.get("createdBy");
    const title = searchParams.get("title");

    if (status) query.status = status;
    if (priority) query.priority = priority;
    if (createdBy) query.createdBy = createdBy;
    if (title) query.title = new RegExp(title, "i");

    const tickets = await TicketModel.find(query).sort({ createdAt: -1 });

    return NextResponse.json(tickets);
}
