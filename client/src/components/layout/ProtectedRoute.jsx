import React, { useContext } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import AuthContext from '../../context/AuthContext';

const ProtectedRoute = ({ roles = [] }) => {
    const { isAuthenticated, loading, user } = useContext(AuthContext);

    if (loading) {
        return <div className="flex items-center justify-center h-screen">Loading...</div>; // Or use a Loader component
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    if (roles.length > 0 && !roles.includes(user.role)) {
        return <div className="container mt-4"><h3>Not Authorized</h3></div>; // Or redirect
    }

    return <Outlet />;
};

export default ProtectedRoute;
