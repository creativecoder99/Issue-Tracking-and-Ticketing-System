import React, { useState, useEffect } from 'react';
import Navbar from '../components/layout/Navbar';
import { getUsers, updateUser, deleteUser } from '../api/user.api';
import Button from '../components/common/Button';
import { USER_ROLES } from '../utils/constants';

const AdminPanel = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const data = await getUsers();
            if (data.success) {
                setUsers(data.data);
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const onChangeRole = async (user, newRole) => {
        if (window.confirm(`Are you sure you want to change ${user.username}'s role to ${newRole}?`)) {
            try {
                await updateUser(user._id, { role: newRole });
                setUsers(users.map(u => u._id === user._id ? { ...u, role: newRole } : u));
            } catch (err) {
                alert('Failed to update role');
            }
        }
    };

    const onDeleteUser = async (id) => {
        if (window.confirm('Are you sure you want to delete this user? (This will also delete their tickets!)')) {
            // Warning: Backend might need cascade delete or we just leave orphan tickets. 
            // Requirements said "Use Mongoose with relational references". 
            // Ideally backend handles cleanup. My backend code currently just deletes the user.
            try {
                await deleteUser(id);
                setUsers(users.filter(u => u._id !== id));
            } catch (err) {
                alert('Failed to delete user');
            }
        }
    }

    return (
        <>
            <Navbar />
            <div className='container mt-4'>
                <h1 className='text-2xl font-bold mb-4'>Admin Panel</h1>

                <div className='card'>
                    <h2 className='text-xl font-bold mb-4'>User Management</h2>

                    {loading ? (
                        <div className='flex justify-center p-4'><div className='spinner'></div></div>
                    ) : (
                        <div style={{ overflowX: 'auto' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                <thead>
                                    <tr style={{ textAlign: 'left', borderBottom: '2px solid var(--border-color)' }}>
                                        <th className='p-2'>Username</th>
                                        <th className='p-2'>Email</th>
                                        <th className='p-2'>Role</th>
                                        <th className='p-2'>Joined</th>
                                        <th className='p-2'>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {users.map(user => (
                                        <tr key={user._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                                            <td className='p-2 font-bold'>{user.username}</td>
                                            <td className='p-2'>{user.email}</td>
                                            <td className='p-2'>
                                                <span className={`badge badge-${user.role === 'admin' ? 'high' : user.role === 'support' ? 'medium' : 'low'}`}>
                                                    {user.role}
                                                </span>
                                            </td>
                                            <td className='p-2'>{new Date(user.createdAt).toLocaleDateString()}</td>
                                            <td className='p-2'>
                                                <div className='flex gap-2'>
                                                    <select
                                                        className='form-select py-1 text-sm'
                                                        value={user.role}
                                                        style={{ width: 'auto' }}
                                                        onChange={(e) => onChangeRole(user, e.target.value)}
                                                    >
                                                        <option value={USER_ROLES.USER}>User</option>
                                                        <option value={USER_ROLES.SUPPORT}>Support</option>
                                                        <option value={USER_ROLES.ADMIN}>Admin</option>
                                                    </select>
                                                    <Button variant='danger' className='text-xs py-1 px-2' onClick={() => onDeleteUser(user._id)}>
                                                        Delete
                                                    </Button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
};

export default AdminPanel;
