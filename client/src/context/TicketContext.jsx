import { createContext, useState, useEffect, useContext } from 'react';
import { getTickets, getTicket, createTicket, updateTicket, deleteTicket } from '../api/ticket.api';
import AuthContext from './AuthContext';

const TicketContext = createContext();

export const TicketProvider = ({ children }) => {
    const [tickets, setTickets] = useState([]);
    const [ticket, setTicket] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // Filter state
    const [filters, setFilters] = useState({
        status: '',
        priority: '',
        sort: '',
    });

    const { isAuthenticated } = useContext(AuthContext);

    const fetchTickets = async () => {
        if (!isAuthenticated) return;

        setLoading(true);
        try {
            const data = await getTickets(filters);
            if (data.success) {
                setTickets(data.data);
            }
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to fetch tickets');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTickets();
    }, [isAuthenticated, filters]);

    const fetchTicket = async (id) => {
        setLoading(true);
        try {
            const data = await getTicket(id);
            if (data.success) {
                setTicket(data.data);
            }
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to fetch ticket');
        } finally {
            setLoading(false);
        }
    };

    const addTicket = async (ticketData) => {
        setLoading(true);
        try {
            const data = await createTicket(ticketData);
            if (data.success) {
                setTickets([data.data, ...tickets]);
                return true;
            }
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to create ticket');
            return false;
        } finally {
            setLoading(false);
        }
    };

    const editTicket = async (id, ticketData) => {
        setLoading(true);
        try {
            const data = await updateTicket(id, ticketData);
            if (data.success) {
                setTickets(tickets.map(t => t._id === id ? data.data : t));
                setTicket(data.data);
                return true;
            }
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to update ticket');
            return false;
        } finally {
            setLoading(false);
        }
    };

    const removeTicket = async (id) => {
        try {
            await deleteTicket(id);
            setTickets(tickets.filter(t => t._id !== id));
            return true;
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to delete ticket');
            return false;
        }
    };

    const updateFilters = (newFilters) => {
        setFilters(prev => ({ ...prev, ...newFilters }));
    };

    const clearErrors = () => setError(null);

    return (
        <TicketContext.Provider
            value={{
                tickets,
                ticket,
                loading,
                error,
                filters,
                fetchTickets,
                fetchTicket,
                addTicket,
                editTicket,
                removeTicket,
                updateFilters,
                clearErrors
            }}
        >
            {children}
        </TicketContext.Provider>
    );
};

export default TicketContext;
