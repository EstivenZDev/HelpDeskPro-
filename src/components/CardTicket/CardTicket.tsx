import BadgePriority from "../BadgePriority/BadgePriority";
import BadgeStatus from "../BadgeStatus/Badge";
import { Button } from "../Button/Button";

type TicketStatus = 'open' | 'closed' | 'in_progress';
type TicketPriority = 'low' | 'medium' | 'high';

interface TicketCardProps {
  title: string;
  status: TicketStatus;
  priority: TicketPriority;
  createdAt: string;
  onView: () => void;
}

const TicketCard = ({
  title,
  status,
  priority,
  createdAt,
  onView,
}: TicketCardProps) => {
  return (
    <div className="bg-white shadow-xl rounded-xl p-5 w-full max-w-md">
      <h3 className="text-xl font-bold mb-3">{title}</h3>

      <div className="flex flex-col gap-2 text-gray-700 mb-4">
        <p>
          <span className="font-semibold">Estado:</span> 
          <BadgeStatus status={status} />
        </p>
        <p>
          <span className="font-semibold">Prioridad:</span>
          <BadgePriority priority={priority}/>
        </p>
        <p>
          <span className="font-semibold">Fecha de creación:</span>{" "}
          {new Date(createdAt).toLocaleDateString()}
        </p>
      </div>

      <Button content="Ver detalle" onclick={onView}/>

    </div>
  );
};

export default TicketCard;
