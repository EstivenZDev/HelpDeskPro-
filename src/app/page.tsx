'use client';

import { useState, FormEvent } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';

export default function Home() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        if (!email || !password) {
            setMessage('Completa los campos');
            return;
        }

        try {
            setLoading(true);
            setMessage('');
            const result = await signIn('credentials', {
                redirect: false,
                email,
                password,
            });

            if (result?.ok) {
                const session = await fetch('/api/auth/session').then(res => res.json());
                const role = (session?.user as unknown as { role?: string })?.role;

                if (role === 'agent') {
                    router.push('/dashboard_agent');
                } else if (role === 'client') {
                    router.push('/dashboard_client');
                } else {
                    router.push('/');
                }
                setMessage('Inicio de sesión exitoso');
            } else if (result?.error) {
                setMessage(result.error || 'Error al iniciar sesión');
            } else {
                setMessage('Error desconocido');
            }
        } catch {
            setMessage('Error de conexión');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <form onSubmit={handleSubmit} className="bg-white shadow-xl p-8 rounded-xl w-full max-w-sm">
                <h2 className="text-2xl font-bold mb-6 text-center">Iniciar Sesión</h2>

                {message && (
                    <div className={`mb-4 p-3 rounded text-center ${message.includes('exitoso') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        {message}
                    </div>
                )}

                <div className="mb-4">
                    <label className="block text-gray-700 mb-1">Email</label>
                    <input
                        type="email"
                        className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black"
                        placeholder="Correo electrónico"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        disabled={loading}
                    />
                </div>

                <div className="mb-6">
                    <label className="block text-gray-700 mb-1">Password</label>
                    <input
                        type="password"
                        className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black"
                        placeholder="Contraseña"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        disabled={loading}
                    />
                </div>

                <button
                    type="submit"
                    className="w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800 transition disabled:opacity-50"
                    disabled={loading}
                >
                    {loading ? 'Cargando...' : 'Entrar'}
                </button>
            </form>
        </div>
    );
}
