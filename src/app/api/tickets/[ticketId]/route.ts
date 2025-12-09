import TicketModel from "@/database/models/ticket";
import { connectDB } from "@/lib/dbConnection";
import { sendEmail } from "@/services/emailService";
import { NextRequest, NextResponse } from "next/server";

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ ticketId: string }> }) {
    try {
        const { ticketId } = await params;
        const body = await request.json();
        const { status, priority } = body;

        if (!status && !priority) {
            return NextResponse.json(
                { error: "Faltan campos requeridos" },
                { status: 400 }
            );
        }

        const updateData: { status?: string; priority?: string } = {};
        if (status) {
            if (!["open", "in_progress", "closed"].includes(status)) {
                return NextResponse.json(
                    { error: "Estado inválido" },
                    { status: 400 }
                );
            }
            updateData.status = status;
            const ticket = await TicketModel.findById(ticketId).populate('createdBy'); 
            await sendEmail(
                ticket.createdBy,
                `Actualización de estado del ticket ${ticketId}`,
                `
    <div style="font-family: Arial, sans-serif; background-color: #fff; color: #333; padding: 20px; border-radius: 10px;">
        <h2 style="font-size: 24px; font-weight: bold; margin-bottom: 20px; color: #000;">El estado de tu ticket es: Cerrado</h2>`

            )
        }

        if (priority) {
            if (!["low", "medium", "high"].includes(priority)) {
                return NextResponse.json(
                    { error: "Prioridad inválida" },
                    { status: 400 }
                );
            }
            updateData.priority = priority;
        }

        await connectDB();
        const updatedTicket = await TicketModel.findByIdAndUpdate(
            ticketId,
            updateData,
            { new: true }
        );

        if (!updatedTicket) {
            return NextResponse.json(
                { error: "Ticket no encontrado" },
                { status: 404 }
            );
        }

        return NextResponse.json(
            {
                success: true,
                message: "Ticket actualizado correctamente",
                data: updatedTicket,
            },
            { status: 200 }
        );
    } catch (error) {
        console.error("Error en PATCH /api/tickets/[ticketId]:", error);
        return NextResponse.json(
            { error: "Error interno del servidor" },
            { status: 500 }
        );
    }
}
