import React, { useEffect, useContext } from 'react';
import TicketContext from '../context/TicketContext';
import TicketCard from '../components/tickets/TicketCard';
import TicketFilters from '../components/tickets/TicketFilters';
import Navbar from '../components/layout/Navbar';
import Button from '../components/common/Button';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';

const Dashboard = () => {
    const { tickets, fetchTickets, loading, filters } = useContext(TicketContext);

    useEffect(() => {
        fetchTickets();
    }, [filters]); // Refetch when filters change

    return (
        <div style={{ minHeight: '100vh', backgroundColor: 'var(--background-color)' }}>
            <Navbar />
            <div className='container mt-4'>
                <div className='flex justify-between items-center mb-4'>
                    <div>
                        <h1 className='text-2xl font-bold'>Dashboard</h1>
                        <p className='text-secondary'>Manage and track your tickets</p>
                    </div>
                    <Link to='/ticket/new'>
                        <Button className='flex items-center gap-2'>
                            <Plus size={18} /> Create Ticket
                        </Button>
                    </Link>
                </div>

                <TicketFilters />

                {loading ? (
                    <div className='flex justify-center mt-8'>
                        <div className='spinner'></div>
                    </div>
                ) : (
                    <div className='grid' style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
                        {tickets.length > 0 ? (
                            tickets.map((ticket) => (
                                <TicketCard key={ticket._id} ticket={ticket} />
                            ))
                        ) : (
                            <div className='col-span-full text-center py-8 text-secondary'>
                                No tickets found.
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
