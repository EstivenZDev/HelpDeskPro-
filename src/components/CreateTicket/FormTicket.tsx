'use client';

import { useState, FormEvent } from 'react';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import { createTicket } from '@/services/ticket';

interface CreateTicketFormProps {
  onSuccess?: () => void;
}

export default function FormTicket({ onSuccess }: CreateTicketFormProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('medium');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const user = useCurrentUser();



  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!title || !description || !priority || !user?.email) {
      setMessage('Completa todos los campos');
      return;
    }

    try {
      setLoading(true);
      setMessage('');
        const response = await createTicket({title, description, createdBy: user.email, priority});
        
      if (response.success) {
        setMessage('Ticket creado exitosamente');
        setTitle('');
        setDescription('');
        setPriority('medium');
        if (onSuccess) onSuccess();
      
      } else {
        setMessage('Error al crear el ticket');
      }
    } catch (error) {
      setMessage('Error de conexión');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (!user) return <p>Debes estar logeado para crear un ticket</p>;

  return (
    <form onSubmit={handleSubmit} className="bg-white shadow-xl p-6 rounded-lg w-full max-w-md mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-center">Crear Ticket</h2>

      {message && (
        <div className={`mb-4 p-3 rounded text-center ${message.includes('exitosamente') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
          {message}
        </div>
      )}

      <div className="mb-4">
        <label className="block text-gray-700 font-semibold mb-2">Título</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Título del ticket"
          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black"
          disabled={loading}
          required
        />
      </div>

      <div className="mb-4">
        <label className="block text-gray-700 font-semibold mb-2">Descripción</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe el problema"
          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black h-32 resize-none"
          disabled={loading}
          required
        />
      </div>

      <div className="mb-6">
        <label className="block text-gray-700 font-semibold mb-2">Prioridad</label>
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value as 'low' | 'medium' | 'high')}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black"
          disabled={loading}
        >
          <option value="low">Baja</option>
          <option value="medium">Media</option>
          <option value="high">Alta</option>
        </select>
      </div>

      <button
        type="submit"
        className="w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800 transition disabled:opacity-50"
        disabled={loading}
      >
        {loading ? 'Creando...' : 'Crear Ticket'}
      </button>
    </form>
  );
}