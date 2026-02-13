import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Loader2 } from 'lucide-react';

interface ProtectedRouteProps {
    children: React.ReactNode;
    requireAdmin?: boolean;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, requireAdmin = false }) => {
    const { isAuthenticated, isAdmin, loading } = useAuth();
    const location = useLocation();

    if (loading) {
        return (
            <div className="min-h-screen bg-[#FAF7F2] flex items-center justify-center">
                <div className="text-center">
                    <Loader2 className="w-8 h-8 text-[#D4AF37] animate-spin mx-auto mb-4" />
                    <p className="text-[#1a1a1a]/30 text-sm font-light">Loading...</p>
                </div>
            </div>
        );
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" state={{ from: location, requireAdmin }} replace />;
    }

    if (requireAdmin && !isAdmin) {
        return <Navigate to="/login" state={{ from: location, requireAdmin: true }} replace />;
    }

    return <>{children}</>;
};

export default ProtectedRoute;
