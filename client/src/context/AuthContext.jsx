import { createContext, useState, useEffect } from 'react';
import { loginUser, registerUser, getMe } from '../api/auth.api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(localStorage.getItem('token'));
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchUser = async () => {
            if (token) {
                try {
                    // Set token in localStorage to ensure it persists if state was updated
                    localStorage.setItem('token', token);
                    const data = await getMe();
                    if (data.success) {
                        setUser(data.data);
                    } else {
                        logout();
                    }
                } catch (err) {
                    console.error(err);
                    logout();
                }
            } else {
                localStorage.removeItem('token');
                setUser(null);
            }
            setLoading(false);
        };

        fetchUser();
    }, [token]);

    const login = async (email, password) => {
        setLoading(true);
        setError(null);
        try {
            const data = await loginUser(email, password);
            if (data.success) {
                setToken(data.token);
                setUser(data.user);
                return true;
            }
        } catch (err) {
            setError(err.response?.data?.error || 'Login failed');
            return false;
        } finally {
            setLoading(false);
        }
    };

    const register = async (username, email, password, role) => {
        setLoading(true);
        setError(null);
        try {
            const data = await registerUser(username, email, password, role);
            if (data.success) {
                setToken(data.token);
                setUser(data.user);
                return true;
            }
        } catch (err) {
            setError(err.response?.data?.error || 'Registration failed');
            return false;
        } finally {
            setLoading(false);
        }
    };

    const logout = () => {
        setToken(null);
        setUser(null);
        localStorage.removeItem('token');
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                token,
                loading,
                error,
                login,
                register,
                logout,
                isAuthenticated: !!user,
                isAdmin: user?.role === 'admin',
                isSupport: user?.role === 'support',
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export default AuthContext;
