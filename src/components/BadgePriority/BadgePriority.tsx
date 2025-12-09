import React, { ReactNode } from 'react'
import { TriangleAlert,ClockAlert,Wind } from 'lucide-react';

type TicketPriority = 'high' | 'medium' | 'low';

interface BadgePriorityProps {
    priority: TicketPriority;
}

const BadgePriority: React.FC<BadgePriorityProps> = ({ priority }) => {
    const priorityIcons = {
        high: <TriangleAlert size={18} />,
        medium: <ClockAlert size={18} />,
        low: <Wind size={18} />,
    };
    
    const statusLabels = {
        high: 'Alta',
        medium: 'Medio',
        low: 'Baja',
    };

    return (
        <span className="flex items-center gap-2 ml-2  px-2">
            {priorityIcons[priority]}
            {statusLabels[priority]}
        </span>
    );
}

export default BadgePriority;
