'use client';

import { createComment, getCommentsByTicket } from "@/services/comments";
import { updateTicketStatus, updateTicketPriority } from "@/services/ticket";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import { useState, FormEvent, useEffect } from "react";
import { sendEmail } from "@/services/emailService";

interface Ticket {
    _id: string;
    title: string;
    description: string;
    status: 'open' | 'in_progress' | 'closed';
    priority: 'low' | 'medium' | 'high';
    createdAt: string;
    createdBy?: string;
}

interface CommentData {
    _id?: string;
    message: string;
    author?: {
        name: string;
        role?: string;
    };
    createdAt?: string;
}

interface TicketDetailProps {
    ticket: Ticket;
    onClose: () => void;
    onTicketUpdated?: () => void;
    onAddComment?: (message: string) => void;
}

const TicketDetail = ({
    ticket,
    onClose,
    onTicketUpdated,
    onAddComment
}: TicketDetailProps) => {
    const user = useCurrentUser();
    const [localStatus, setLocalStatus] = useState<Ticket['status']>(ticket.status);
    const [localPriority, setLocalPriority] = useState<Ticket['priority']>(ticket.priority);
    const [localComments, setLocalComments] = useState<CommentData[]>([])
    const [message, setMessage] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState("");
    const [hasChanges, setHasChanges] = useState(false);

    const handleStatusChange = async (newStatus: Ticket['status']) => {
        setLocalStatus(newStatus);
        setHasChanges(true);
        try {
            await updateTicketStatus(ticket._id, newStatus);
        } catch (error) {
            console.error("Error al actualizar estado:", error);
            setError("Error al actualizar el estado");
        }
    };

    const handlePriorityChange = async (newPriority: Ticket['priority']) => {
        setLocalPriority(newPriority);
        setHasChanges(true);
        try {
            await updateTicketPriority(ticket._id, newPriority);
        } catch (error) {
            console.error("Error al actualizar prioridad:", error);
            setError("Error al actualizar la prioridad");
        }
    };

    useEffect(() => {
        const fetchComments = async () => {
            try {
                const data = await getCommentsByTicket(ticket._id);
                setLocalComments(data || []);
            } catch (error) {
                console.error("Error al obtener comentarios:", error);
                setLocalComments([]);
            }
        }
        fetchComments();
    }, [ticket._id])

    if (!ticket) return null;

    const handleClose = () => {
        if (hasChanges) {
            onTicketUpdated?.();
        }
        onClose();
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setError("");

        if (!message.trim()) {
            setError("El comentario no puede estar vacío");
            return;
        }

        if (!user?.id) {
            setError("Debes estar logeado para comentar");
            return;
        }

        try {
            setIsSubmitting(true);
            const response = await createComment({
                message: message.trim(),
                ticketId: ticket._id,
                author: user.id
            });

            if (response.success) {
                setMessage("");
                const updatedComments = await getCommentsByTicket(ticket._id);
                setLocalComments(updatedComments || []);
                onAddComment?.(message);
            } else {
                setError(response.error || "Error al crear el comentario");
            }
        } catch (error) {
            console.error("Error:", error);
            setError("Error al crear el comentario");
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <div className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-2xl" >


            <button
                onClick={handleClose}
                className="absolute top-3 right-3 text-gray-500 hover:text-black text-xl"
            >
                ×
            </button>


            <h2 className="text-2xl font-semibold mb-4">{ticket.title}</h2>


            <div className="space-y-3 mb-6 bg-gray-50 p-4 rounded-lg ">
                <div className="flex justify-between items-center">
                    <span className="font-semibold">Estado:</span>
                    {user?.role === 'agent' ? (
                        <select
                            value={localStatus}
                            onChange={(e) => handleStatusChange(e.target.value as Ticket['status'])}
                            className="px-3 py-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                        >
                            <option value="open">Abierto</option>
                            <option value="in_progress">En progreso</option>
                            <option value="closed">Cerrado</option>
                        </select>) : (
                        <span>{localStatus === 'open' ? 'Abierto' : localStatus === 'in_progress' ? 'En progreso' : 'Cerrado'}</span>
                    )}
                </div>

                <div className="flex justify-between items-center">
                    <span className="font-semibold">Prioridad:</span>
                    {user?.role === 'agent' ? (
                        <select
                            value={localPriority}
                            onChange={(e) => handlePriorityChange(e.target.value as Ticket['priority'])}
                            className="px-3 py-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                        >
                            <option value="low">Baja</option>
                            <option value="medium">Media</option>
                            <option value="high">Alta</option>
                        </select>) : (
                        <span>{localPriority === 'low' ? 'Baja' : localPriority === 'medium' ? 'Media' : 'Alta'}</span>
                    )}
                </div>

                <p><span className="font-semibold">Creado por:</span> {ticket.createdBy || 'Desconocido'}</p>
                <p><span className="font-semibold">Creado en:</span> {new Date(ticket.createdAt).toLocaleString()}</p>
            </div>


            <div className="mb-6">
                <h3 className="font-semibold mb-2">Descripción</h3>
                <p className="text-gray-700 whitespace-pre-wrap">{ticket.description || "Sin descripción"}</p>
            </div>


            <h3 className="text-lg font-medium mb-3">Comentarios</h3>

            <div className="max-h-64 overflow-y-auto mb-4 space-y-3 pr-2 bg-gray-50 p-3 rounded-lg">
                {localComments.length > 0 ? (
                    localComments.map((comment, i) => (
                        <div
                            key={i}
                            className="p-3 rounded-lg border bg-white border-gray-200"
                        >
                            <p className="text-sm font-semibold text-gray-700">
                                {comment.author?.role === 'agent' ? '👨‍💼 Agente' : '👥 Cliente'} - {comment.author?.name || 'Desconocido'}
                            </p>
                            <p className="text-sm mt-1">{comment.message}</p>
                            <p className="text-xs text-gray-400 mt-2">
                                {comment.createdAt ? new Date(comment.createdAt).toLocaleString() : 'Hace poco'}
                            </p>
                        </div>
                    ))
                ) : (
                    <p className="text-gray-500 text-sm italic">Aún no hay comentarios.</p>
                )}
            </div>

            {error && <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg text-sm">{error}</div>}

            {ticket.status === 'closed' ? (
                <p className="text-gray-500 italic mb-4">Este ticket ya cerró.</p>
            ) : (
                <form onSubmit={handleSubmit} className="flex gap-2 mt-4 pt-4 border-t">
                    <input
                        type="text"
                        placeholder="Escribir comentario..."
                        className="flex-1 px-3 py-2 bg-white border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-black"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        disabled={isSubmitting}
                    />

                    <button
                        type="submit"
                        className="px-4 py-2 bg-black text-white rounded-lg shadow hover:bg-gray-800 transition disabled:opacity-50"
                        disabled={isSubmitting || !message.trim()}
                    >
                        {isSubmitting ? "Enviando..." : "Enviar"}
                    </button>
                </form>
            )}
        </div>
    );
};

export default TicketDetail;

