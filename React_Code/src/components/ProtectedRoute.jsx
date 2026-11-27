import { Navigate, useLocation } from "react-router-dom";

import { useAuth } from "../context/AuthContext.jsx";

export default function ProtectedRoute({ children }) {
    const { user, loading } = useAuth();
    const location = useLocation();

    if (loading) {
        return (
            <main className="page-wait" aria-live="polite">
                <p>Checking your login...</p>
            </main>
        );
    }

    if (!user) {
        return <Navigate to="/" replace state={{ loginRequired: true, requestedPath: location.pathname }} />;
    }

    return children;
}
