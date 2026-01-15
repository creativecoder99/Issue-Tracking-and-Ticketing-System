import React, { useContext } from 'react';
import TicketContext from '../../context/TicketContext';
import { TICKET_PRIORITY, TICKET_STATUS } from '../../utils/constants';

const TicketFilters = () => {
    const { filters, updateFilters } = useContext(TicketContext);

    const onChange = (e) => {
        updateFilters({ [e.target.name]: e.target.value });
    };

    return (
        <div className='card mb-4 p-4'>
            <div className='flex gap-4 flex-col md:flex-row'>
                <div className='form-group mb-0' style={{ flex: 1 }}>
                    <select
                        className='form-select'
                        name='status'
                        value={filters.status}
                        onChange={onChange}
                    >
                        <option value=''>All Statuses</option>
                        <option value={TICKET_STATUS.OPEN}>Open</option>
                        <option value={TICKET_STATUS.IN_PROGRESS}>In Progress</option>
                        <option value={TICKET_STATUS.CLOSED}>Closed</option>
                    </select>
                </div>
                <div className='form-group mb-0' style={{ flex: 1 }}>
                    <select
                        className='form-select'
                        name='priority'
                        value={filters.priority}
                        onChange={onChange}
                    >
                        <option value=''>All Priorities</option>
                        <option value={TICKET_PRIORITY.LOW}>Low</option>
                        <option value={TICKET_PRIORITY.MEDIUM}>Medium</option>
                        <option value={TICKET_PRIORITY.HIGH}>High</option>
                    </select>
                </div>
            </div>
        </div>
    );
};

export default TicketFilters;
