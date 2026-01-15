import React, { useEffect, useContext, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import TicketContext from '../context/TicketContext';
import AuthContext from '../context/AuthContext';
import Navbar from '../components/layout/Navbar';
import Button from '../components/common/Button';
import CommentSection from '../components/tickets/CommentSection';
import { TICKET_STATUS, TICKET_PRIORITY, USER_ROLES } from '../utils/constants';

const TicketDetails = () => {
    const { id } = useParams();
    const { ticket, fetchTicket, editTicket, removeTicket, loading, error } = useContext(TicketContext);
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    const [status, setStatus] = useState('');

    useEffect(() => {
        fetchTicket(id);
    }, [id]);

    useEffect(() => {
        if (ticket) {
            setStatus(ticket.status);
        }
    }, [ticket]);

    const onStatusChange = async (e) => {
        const newStatus = e.target.value;
        setStatus(newStatus);
        await editTicket(id, { status: newStatus });
    };

    const onDelete = async () => {
        // Removed window.confirm as it was causing issues for the user
        const success = await removeTicket(id);
        if (success) {
            navigate('/dashboard');
        }
    };

    if (loading || !ticket) {
        return (
            <>
                <Navbar />
                <div className='container mt-4 flex justify-center'>
                    <div className='spinner'></div>
                </div>
            </>
        );
    }

    const isAdminOrSupport = user?.role === USER_ROLES.ADMIN || user?.role === USER_ROLES.SUPPORT;
    const isOwner = ticket.createdBy?._id === user?._id || ticket.createdBy === user?._id;

    return (
        <>
            <Navbar />
            <div className='container mt-4'>
                <Button variant='secondary' onClick={() => navigate('/dashboard')} className='mb-4'>
                    &larr; Back to Dashboard
                </Button>

                {error && (
                    <div className='p-4 mb-4 text-sm' style={{ backgroundColor: '#fee2e2', color: '#991b1b', borderRadius: '4px' }}>
                        {error}
                    </div>
                )}

                <div className='card'>
                    <div className='flex justify-between items-start'>
                        <div>
                            <h1 className='text-2xl font-bold mb-2'>{ticket.title}</h1>
                            <div className='flex gap-2 mb-4'>
                                <span className={`badge badge-${ticket.priority}`}>{ticket.priority.toUpperCase()}</span>
                                <span className={`badge badge-${ticket.status}`}>{ticket.status.replace('_', ' ').toUpperCase()}</span>
                            </div>
                        </div>

                        {/* Status Update for Admin/Support */}
                        {isAdminOrSupport && (
                            <div className='flex items-center gap-2'>
                                <span className='text-sm font-bold'>Update Status:</span>
                                <select className='form-select py-1' value={status} onChange={onStatusChange} style={{ width: 'auto' }}>
                                    <option value={TICKET_STATUS.OPEN}>Open</option>
                                    <option value={TICKET_STATUS.IN_PROGRESS}>In Progress</option>
                                    <option value={TICKET_STATUS.CLOSED}>Closed</option>
                                </select>
                            </div>
                        )}

                        {/* Delete for Admin or Owner */}
                        {(user?.role === USER_ROLES.ADMIN || user?.role === USER_ROLES.SUPPORT || isOwner) && (
                            <Button variant='danger' onClick={onDelete} className='ml-4'>
                                Delete Ticket
                            </Button>
                        )}
                    </div>

                    <p className='text-secondary mb-4 p-4 bg-gray-50 rounded-lg' style={{ backgroundColor: '#f9fafb', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)' }}>
                        {ticket.description}
                    </p>

                    <div className='flex justify-between text-sm text-secondary border-t pt-4' style={{ borderTop: '1px solid var(--border-color)' }}>
                        <span>Reported by: <strong>{ticket.createdBy?.username}</strong></span>
                        <span>Reported on: {new Date(ticket.createdAt).toLocaleString()}</span>
                    </div>

                    <CommentSection ticketId={ticket._id} />

                </div>
            </div>
        </>
    );
};

export default TicketDetails;
