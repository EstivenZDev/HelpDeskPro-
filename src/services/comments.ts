import axios from "axios";

interface CreateTicketData {
  message: string;
  author: string;
  ticketId: string;
}


export const createComment = async ({message, author, ticketId}:CreateTicketData) => {
    const res = await axios.post("/api/comments", {
        message: message,
        author: author,
        ticketId: ticketId
    }
    );
    return res.data;
}


export const getCommentsByTicket = async (ticketId: string) => {
    const res = await axios.get(`/api/comments?ticketId=${ticketId}`);
    return res.data;
}

