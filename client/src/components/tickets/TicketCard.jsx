import React from 'react';
import { Link } from 'react-router-dom';
import { TICKET_PRIORITY, TICKET_STATUS } from '../../utils/constants';

const TicketCard = ({ ticket }) => {
    const getStatusBadge = (status) => {
        return `badge badge-${status}`;
    };

    const getPriorityBadge = (priority) => {
        return `badge badge-${priority}`;
    };

    return (
        <div className='card mb-4'>
            <div className='flex justify-between items-center mb-2'>
                <span className={getPriorityBadge(ticket.priority)}>
                    {ticket.priority.toUpperCase()}
                </span>
                <span className={getStatusBadge(ticket.status)}>
                    {ticket.status.replace('_', ' ').toUpperCase()}
                </span>
            </div>
            <h3 className='text-lg font-bold mb-2'>
                <Link to={`/ticket/${ticket._id}`} style={{ color: 'var(--text-primary)' }}>
                    {ticket.title}
                </Link>
            </h3>
            <p className='text-sm text-secondary mb-4' style={{ color: 'var(--text-secondary)' }}>
                {ticket.description.substring(0, 100)}...
            </p>
            <div className='flex justify-between items-center text-sm text-secondary' style={{ color: 'var(--text-secondary)' }}>
                <span>
                    Created by: {ticket.createdBy?.username || 'Unknown'}
                </span>
                <span>
                    {new Date(ticket.createdAt).toLocaleDateString()}
                </span>
            </div>
            <div className='mt-4 flex justify-end'>
                <Link to={`/ticket/${ticket._id}`} className='btn btn-secondary text-sm'>
                    View Details
                </Link>
            </div>
        </div>
    );
};

export default TicketCard;
