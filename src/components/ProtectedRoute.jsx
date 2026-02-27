import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/**
 * ProtectedRoute — wraps pages that require authentication.
 * - Redirects unsigned users to /login
 * - Redirects users without a role to /role-select
 * - Optionally restricts to specific roles
 */
const ProtectedRoute = ({ children, allowedRoles }) => {
    const { isSignedIn, isLoaded, role } = useAuth();

    if (!isLoaded) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center">
                <div className="w-8 h-8 border-3 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin" />
            </div>
        );
    }

    if (!isSignedIn) {
        return <Navigate to="/login" replace />;
    }

    if (!role) {
        return <Navigate to="/role-select" replace />;
    }

    if (allowedRoles && !allowedRoles.includes(role)) {
        // Redirect to their correct dashboard
        const ROLE_DASHBOARDS = { seller: '/seller/list', recycler: '/recycler/feed', buyer: '/marketplace', ngo: '/ngo' };
        return <Navigate to={ROLE_DASHBOARDS[role] || '/'} replace />;
    }

    return children;
};

export default ProtectedRoute;
