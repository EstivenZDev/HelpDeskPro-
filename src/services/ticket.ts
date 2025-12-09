
import axios from "axios";

interface CreateTicketData {
  title: string;
  description: string;
  createdBy: string;
  priority: "low" | "medium" | "high";
}

export const getTicketsByUser = async (userEmail: string) => {
    const res = await axios.get(`/api/tickets?createdBy=${userEmail}`);
    return res.data;
}

export const getAllTickets = async (filters: Record<string, string> = {}) => {
    const queryString = new URLSearchParams(filters).toString();
    const res = await axios.get(`/api/tickets${queryString ? `?${queryString}` : ""}`);
    return res.data;
};
export const createTicket = async ({title, description, priority, createdBy}:CreateTicketData) => {
    const res = await axios.post("/api/tickets", {
        title: title,
        description: description,
        priority: priority,
        createdBy: createdBy
    }
    );
    return res.data;
}


export const updateTicketStatus = async (ticketId: string, status: string) => {
    const res = await axios.patch(`/api/tickets/${ticketId}`, {
        status: status
    });
    return res.data;
}

export const updateTicketPriority = async (ticketId: string, priority: string) => {
    const res = await axios.patch(`/api/tickets/${ticketId}`, {
        priority: priority
    });
    return res.data;
}


