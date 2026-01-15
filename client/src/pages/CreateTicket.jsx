import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import TicketContext from '../context/TicketContext';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import Navbar from '../components/layout/Navbar';
import { TICKET_PRIORITY } from '../utils/constants';

const CreateTicket = () => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        priority: TICKET_PRIORITY.LOW,
    });

    const { addTicket, error } = useContext(TicketContext);
    const navigate = useNavigate();

    const { title, description, priority } = formData;

    const onChange = (e) =>
        setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async (e) => {
        e.preventDefault();
        const success = await addTicket(formData);
        if (success) {
            navigate('/dashboard');
        }
    };

    return (
        <>
            <Navbar />
            <div className='container mt-4'>
                <div className='flex justify-center'>
                    <div className='card' style={{ width: '100%', maxWidth: '600px' }}>
                        <h2 className='text-xl font-bold mb-4'>Create New Ticket</h2>
                        {error && (
                            <div className='p-4 mb-4 text-sm' style={{ backgroundColor: '#fee2e2', color: '#991b1b', borderRadius: '4px' }}>
                                {error}
                            </div>
                        )}
                        <form onSubmit={onSubmit}>
                            <Input
                                label="Ticket Title"
                                name="title"
                                value={title}
                                onChange={onChange}
                                required
                                placeholder="Brief summary of the issue"
                            />

                            <div className="form-group">
                                <label className="form-label" htmlFor="description">Description</label>
                                <textarea
                                    className="form-textarea"
                                    name="description"
                                    id="description"
                                    rows="5"
                                    value={description}
                                    onChange={onChange}
                                    required
                                    placeholder="Detailed description of the issue"
                                ></textarea>
                            </div>

                            <div className="form-group">
                                <label className="form-label" htmlFor="priority">Priority</label>
                                <select
                                    className="form-select"
                                    name="priority"
                                    value={priority}
                                    onChange={onChange}
                                >
                                    <option value={TICKET_PRIORITY.LOW}>Low</option>
                                    <option value={TICKET_PRIORITY.MEDIUM}>Medium</option>
                                    <option value={TICKET_PRIORITY.HIGH}>High</option>
                                </select>
                            </div>

                            <div className='flex justify-end gap-2'>
                                <Button variant='secondary' onClick={() => navigate('/dashboard')}>Cancel</Button>
                                <Button type="submit">Submit Ticket</Button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>
    );
};

export default CreateTicket;
