import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import Dashboard from './pages/Dashboard';
import CreateTicket from './pages/CreateTicket';
import TicketDetails from './pages/TicketDetails';
import AdminPanel from './pages/AdminPanel';
import ProtectedRoute from './components/layout/ProtectedRoute';
import { USER_ROLES } from './utils/constants';

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Protected Routes */}
      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/ticket/new" element={<CreateTicket />} />
        <Route path="/ticket/:id" element={<TicketDetails />} />
      </Route>

      {/* Admin Route */}
      <Route element={<ProtectedRoute roles={[USER_ROLES.ADMIN]} />}>
        <Route path="/admin" element={<AdminPanel />} />
      </Route>

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default App;
