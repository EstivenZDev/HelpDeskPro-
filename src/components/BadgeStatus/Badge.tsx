import React, { ReactNode } from 'react'
import { ClipboardClock, Lock, LockOpen } from 'lucide-react';

type TicketStatus = 'open' | 'closed' | 'in_progress';

interface BadgeStatusProps {
    status: TicketStatus;
}

const BadgeStatus: React.FC<BadgeStatusProps> = ({ status }) => {
    const statusIcons = {
        open: <LockOpen size={18} />,
        closed: <Lock size={18} />,
        in_progress: <ClipboardClock size={18} />,
    };
    
    const statusLabels = {
        open: 'Abierto',
        closed: 'Cerrado',
        in_progress: 'En progreso',
    };

    return (
        <span className="flex items-center gap-2 ml-2 bg-black rounded-md text-white w-[140px] px-2">
            {statusIcons[status]}
            {statusLabels[status]}
        </span>
    );
}

export default BadgeStatus;
