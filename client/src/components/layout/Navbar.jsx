import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthContext from '../../context/AuthContext';
import { LogOut, User as UserIcon, Shield } from 'lucide-react';

const Navbar = () => {
    const { user, logout, isAdmin } = useContext(AuthContext);
    const navigate = useNavigate();

    const onLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className='bg-white shadow-sm' style={{ borderBottom: '1px solid var(--border-color)', padding: '1rem 0' }}>
            <div className='container flex justify-between items-center'>
                <div className='flex items-center gap-6'>
                    <Link to='/dashboard' className='text-xl font-bold' style={{ color: 'var(--primary-color)' }}>
                        SupportDesk
                    </Link>
                    <div className='hidden md:flex gap-4'>
                        <Link to='/dashboard' className='text-sm font-medium hover:text-blue-600'>Dashboard</Link>
                        {isAdmin && <Link to='/admin' className='text-sm font-medium hover:text-blue-600'>Admin Panel</Link>}
                    </div>
                </div>

                <div className='flex items-center gap-4'>
                    <div className='flex items-center gap-2'>
                        <UserIcon size={18} />
                        <span className='font-bold hidden sm:inline'>{user?.username}</span>
                        <span className='badge badge-low text-xs'>{user?.role}</span>
                    </div>
                    <button onClick={onLogout} className='btn btn-secondary flex items-center gap-2 text-sm'>
                        <LogOut size={16} /> <span className="hidden sm:inline">Logout</span>
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
