import { useEffect, useState } from "react";
import { Navigate, Route, Routes, useLocation, useNavigate } from "react-router-dom";

import AuthModal from "./components/AuthModal.jsx";
import Layout from "./components/Layout.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import { useAuth } from "./context/AuthContext.jsx";
import Home from "./pages/Home.jsx";
import Explore from "./pages/Explore.jsx";
import Directory from "./pages/Directory.jsx";
import Contact from "./pages/Contact.jsx";
import Account from "./pages/Account.jsx";

export default function App() {
    const { user, loading } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [modal, setModal] = useState(null);

    useEffect(() => {
        if (!loading && !user && location.state?.loginRequired) {
            setModal({ mode: "prompt", target: location.state.requestedPath });
            navigate("/", { replace: true, state: null });
        }
    }, [loading, user, location.state, navigate]);

    function requestAccess(target) {
        if (user) {
            navigate(target);
        } else {
            setModal({ mode: "prompt", target });
        }
    }

    function openLogin() {
        setModal({ mode: "login", target: null });
    }

    function loginSuccess() {
        const target = modal?.target;
        setModal(null);

        if (target) {
            navigate(target);
        }
    }

    return (
        <>
            <Routes>
                <Route element={<Layout requestAccess={requestAccess} openLogin={openLogin} />}>
                    <Route path="/" element={<Home requestAccess={requestAccess} />} />

                    <Route path="/explore" element={<ProtectedRoute><Explore /></ProtectedRoute>} />

                    <Route path="/directory" element={<ProtectedRoute><Directory /></ProtectedRoute>} />

                    <Route path="/contact" element={<ProtectedRoute><Contact /></ProtectedRoute>} />

                    <Route path="/account" element={<ProtectedRoute><Account /></ProtectedRoute>} />

                    <Route path="*" element={<Navigate to="/" replace />} />
                </Route>
            </Routes>

            {modal && (
                <AuthModal
                    key={`${modal.mode}-${modal.target ?? "direct"}`}
                    modal={modal}
                    onClose={() => setModal(null)}
                    onSuccess={loginSuccess}
                />
            )}
        </>
    );
}
