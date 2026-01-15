import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthContext from '../../context/AuthContext';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import Footer from '../../components/common/Footer';
import { USER_ROLES } from '../../utils/constants';

const Register = () => {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        confirmPassword: '',
        role: USER_ROLES.USER, // Default role
    });

    const { register, error } = useContext(AuthContext);
    const navigate = useNavigate();

    const { username, email, password, confirmPassword, role } = formData;

    const onChange = (e) =>
        setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async (e) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            alert('Passwords do not match');
            return;
        }
        const success = await register(username, email, password, role);
        if (success) {
            navigate('/dashboard');
        }
    };

    return (
        <div className='auth-background'>
            <div className='auth-card-wrapper flex-col gap-4'>
                <div className='text-center mb-8 text-white'>
                    <h1 className='text-4xl font-bold mb-2'>Welcome to Ticket Management Company</h1>
                    <p className='text-xl italic opacity-90'>Your Problem, Our Priority</p>
                </div>
                <div className='auth-card glass-card'>
                    <h2 className='text-center text-xl font-bold mb-4'>Create an Account</h2>
                    {error && (
                        <div className='p-4 mb-4 text-sm' style={{ backgroundColor: '#fee2e2', color: '#991b1b', borderRadius: '4px' }}>
                            {error}
                        </div>
                    )}
                    <form onSubmit={onSubmit}>
                        <Input
                            label="Username"
                            type="text"
                            name="username"
                            value={username}
                            onChange={onChange}
                            required
                            placeholder="Enter username"
                        />
                        <Input
                            label="Email Address"
                            type="email"
                            name="email"
                            value={email}
                            onChange={onChange}
                            required
                            placeholder="Enter email"
                        />
                        <Input
                            label="Password"
                            type="password"
                            name="password"
                            value={password}
                            onChange={onChange}
                            required
                            placeholder="Enter password"
                        />
                        <Input
                            label="Confirm Password"
                            type="password"
                            name="confirmPassword"
                            value={confirmPassword}
                            onChange={onChange}
                            required
                            placeholder="Confirm password"
                        />

                        <div className="form-group">
                            <label className="form-label" htmlFor="role">Role (For Demo Purpose)</label>
                            <select
                                className="form-select"
                                name="role"
                                value={role}
                                onChange={onChange}
                            >
                                <option value={USER_ROLES.USER}>User</option>
                                <option value={USER_ROLES.SUPPORT}>Support Agent</option>
                                <option value={USER_ROLES.ADMIN}>Admin</option>
                            </select>
                        </div>

                        <Button type="submit" block className="mt-4">
                            Register
                        </Button>
                    </form>
                    <p className='text-center mt-4 text-sm'>
                        Already have an account? <Link to="/login" style={{ color: 'var(--primary-color)', fontWeight: 'bold' }}>Login</Link>
                    </p>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default Register;
