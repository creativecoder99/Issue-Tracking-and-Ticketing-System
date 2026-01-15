import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthContext from '../../context/AuthContext';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import Footer from '../../components/common/Footer';

const Login = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });

    const { login, error } = useContext(AuthContext);
    const navigate = useNavigate();

    const { email, password } = formData;

    const onChange = (e) =>
        setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async (e) => {
        e.preventDefault();
        const success = await login(email, password);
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
                    <h2 className='text-center text-xl font-bold mb-4'>Login to Support Desk</h2>
                    {error && (
                        <div className='p-4 mb-4 text-sm' style={{ backgroundColor: '#fee2e2', color: '#991b1b', borderRadius: '4px' }}>
                            {error}
                        </div>
                    )}
                    <form onSubmit={onSubmit}>
                        <Input
                            label="Email Address"
                            type="email"
                            name="email"
                            value={email}
                            onChange={onChange}
                            required
                            placeholder="Enter your email"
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
                        <Button type="submit" block className="mt-4">
                            Login
                        </Button>
                    </form>
                    <p className='text-center mt-4 text-sm'>
                        Don't have an account? <Link to="/register" style={{ color: 'var(--primary-color)', fontWeight: 'bold' }}>Register</Link>
                    </p>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default Login;
