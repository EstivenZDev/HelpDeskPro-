'use client';

import { useEffect, useState } from 'react'
import { useCurrentUser } from '@/hooks/useCurrentUser';
import { signOut } from 'next-auth/react';
import TicketCard from '@/components/CardTicket/CardTicket';
import { Modal } from '@/components/Modal/Modal';
import FormTicket from '@/components/CreateTicket/FormTicket';
import TicketDetail from '@/components/DetailTicket/Detail';
import { getAllTickets } from '@/services/ticket';
import { Funnel } from 'lucide-react';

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
    const [filterType, setFilterType] = useState("");
    const [filterValue, setFilterValue] = useState("");


    const getTickets = async () => {
        try {
            setLoading(true);
            const data = await getAllTickets();

            if (data) {
                setTickets(data);
            } else {
                console.error('getAllTickets no retornó un array:', data);
                setTickets([]);
            }
        } catch (error) {
            console.error('Error al obtener tickets:', error);
            setTickets([]);
        } finally {
            setLoading(false);
        }
    };


    useEffect(() => {
        getTickets();
    }, []);

    if (user?.role !== 'agent') {
        return <p>No tienes permiso para ver esta página</p>;
    }



    

    if (!user?.document) {

        return <><p>No logeado</p></>;
    }



    if (!user) return <p>No estás logeado</p>;

    const openDetailModal = (ticket: Ticket) => {
        setSelectedTicket(ticket);
        setIsDetailModalOpen(true);
    }


    const applyFilters = async () => {
        if (!filterType || !filterValue) {
            getTickets();
            return;
        }

        const data = await getAllTickets({ [filterType]: filterValue });
        setTickets(data);
    };

    const resetFilters = () => {
        setFilterType("");
        setFilterValue("");
        getTickets();
    };



    return (
        <div className="flex flex-col h-screen">
            <nav className="bg-white shadow-xl p-6 flex items-center justify-between">
                <h2 className="text-2xl font-bold">Bienvenid/a admin, {user.name}</h2>

                <button
                    onClick={() => signOut({ callbackUrl: "/" })}
                    className="bg-black text-white py-2 px-4 rounded-lg hover:bg-gray-800 transition"
                >
                    Cerrar sesión
                </button>
            </nav>
            <div className="p-5 flex flex-wrap justify-end items-center gap-3">

                <Funnel />

                <select
                    className="px-3 py-2 bg-white border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-black"
                    value={filterType}
                    onChange={(e) => setFilterType(e.target.value)}
                >
                    <option value="">Selecciona filtro</option>
                    <option value="status">Estado</option>
                    <option value="priority">Prioridad</option>
                </select>

                <select
                    className="px-3 py-2 bg-white border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-black"
                    value={filterValue}
                    onChange={(e) => setFilterValue(e.target.value)}
                >
                    {filterType && filterType === "status" && (
                        <>
                            <option value="open">Abierto</option>
                            <option value="in_progress">En progreso</option>
                            <option value="closed">Cerrado</option>
                        </>
                    )}
                    {filterType && filterType === "priority" && (
                        <>
                            <option value="low">Baja</option>
                            <option value="medium">Media</option>
                            <option value="high">Alta</option>
                        </>
                    )}
                </select>






                <button
                    onClick={applyFilters}
                    className="bg-black text-white py-2 px-4 rounded-lg hover:bg-gray-800 transition"
                >
                    Filtrar
                </button>


                <button
                    onClick={resetFilters}
                    className="bg-gray-200 text-black py-2 px-4 rounded-lg hover:bg-gray-300 transition"
                >
                    Reset
                </button>
            </div>
            <section className="flex-1 p-6 overflow-auto">


                {loading && <p>Cargando tickets...</p>}

                {!loading && tickets.length === 0 && (
                    <p className="text-gray-500">No tienes tickets aún</p>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {tickets.map((ticket) => (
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
                            onAddComment={(message: string) => {
                                console.log('Comentario agregado:', message);
                            }}
                            onTicketUpdated={() => {
                                getTickets();
                            }}
                        />
                    </Modal>
                )}
            </section>
        </div>
    );
}
