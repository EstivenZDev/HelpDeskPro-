'use client';

import { useEffect, useState } from 'react'
import { useCurrentUser } from '@/hooks/useCurrentUser';
import { signOut } from 'next-auth/react';
import TicketCard from '@/components/CardTicket/CardTicket';
import { Modal } from '@/components/Modal/Modal';
import FormTicket from '@/components/CreateTicket/FormTicket';
import { getTicketsByUser } from '@/services/ticket';
import TicketDetail from '@/components/DetailTicket/Detail';

interface Ticket {
    _id: string;
    title: string;
    description: string;
    status: 'open' | 'in_progress' | 'closed';
    priority: 'low' | 'medium' | 'high';
    createdAt: string;
}

export default function Profile() {

    const user = useCurrentUser();
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
    const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
    const [tickets, setTickets] = useState<Ticket[]>([]);
    const [loading, setLoading] = useState(true);



    const getTickets = async () => {
        if (!user?.email) return;

        try {
            setLoading(true);
            const data = await getTicketsByUser(user.email);
            setTickets(data)
        } catch (error) {
            console.error('Error al obtener tickets:', error);
            setTickets([]);
        } finally {
            setLoading(false);
        }
    };


    useEffect(() => {
        getTickets();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [user?.document]);

    if (user?.role !== 'client') {
        return <p>No tienes permiso para ver esta página</p>;
    }




    if (!user?.document) {

        return <><p>No logeado</p></>;
    }



    if (!user) return <p>No estás logeado</p>;

    const openCreateModal = () => {
        setIsCreateModalOpen(true);
    }

    const openDetailModal = (ticket: Ticket) => {
        setSelectedTicket(ticket);
        setIsDetailModalOpen(true);
    }



    return (
        <div className="flex flex-col h-screen">
            <nav className="bg-white shadow-xl p-6 flex items-center justify-between">
                <h2 className="text-2xl font-bold">Hola, {user.name}</h2>

                <button
                    onClick={() => signOut({ callbackUrl: "/" })}
                    className="bg-black text-white py-2 px-4 rounded-lg hover:bg-gray-800 transition"
                >
                    Cerrar sesión
                </button>
            </nav>
            <section className="flex-1 p-6 overflow-auto">
                <button className="bg-black text-white p-3 rounded-lg hover:bg-gray-800 transition mb-6" onClick={openCreateModal}>Crear ticket</button>

                {loading && <p>Cargando tickets...</p>}

                {!loading && tickets && tickets.length == 0 && (
                    <p className="text-gray-500">No tienes tickets aún</p>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {tickets && tickets.map((ticket) => (
                        <TicketCard
                            key={ticket._id}
                            title={ticket.title}
                            status={ticket.status}
                            priority={ticket.priority}
                            onView={() => openDetailModal(ticket)}
                            createdAt={ticket.createdAt}
                        />
                    ))}
                </div>

                <Modal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)}>
                    <FormTicket onSuccess={() => {
                        setIsCreateModalOpen(false);
                        getTickets();
                    }} />
                </Modal>

                {selectedTicket && (
                    <Modal isOpen={isDetailModalOpen} onClose={() => {
                        setIsDetailModalOpen(false);
                        setSelectedTicket(null);
                    }}>
                        <TicketDetail
                            ticket={selectedTicket}
                            onClose={() => {
                                setIsDetailModalOpen(false);
                                setSelectedTicket(null);
                            }}
                        />
                    </Modal>
                )}
            </section>
        </div>
    );
}
