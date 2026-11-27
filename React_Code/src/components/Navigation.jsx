import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext.jsx";
import { readableFirebaseError } from "../helpers.js";

export function ProtectedLink({ to, children, className = "", requestAccess }) {
    const { user } = useAuth();
    const navigate = useNavigate();

    function handleClick(event) {
        event.preventDefault();

        if (user) {
            navigate(to);
        } else {
            requestAccess(to);
        }
    }

    return (
        <Link to={to} className={className} onClick={handleClick}>
            {children}
        </Link>
    );
}

export default function Navigation({ requestAccess, openLogin }) {
    const { user, loading, logOut } = useAuth();
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);
    const navigate = useNavigate();

    async function handleLogout() {
        setError("");
        setBusy(true);

        try {
            await logOut();
            navigate("/");
        } catch (logoutError) {
            setError(readableFirebaseError(logoutError));
        } finally {
            setBusy(false);
        }
    }

    return (
        <header>
            <nav className="navbar" aria-label="Main navigation">
                <Link className="website-name" to="/">
                    The Threat of Extinction
                </Link>

                <ul className="nav-links">
                    <li>
                        <Link to="/">Home</Link>
                    </li>

                    <li>
                        <ProtectedLink to="/explore" requestAccess={requestAccess}>
                            Explore
                        </ProtectedLink>
                    </li>

                    <li>
                        <ProtectedLink to="/directory" requestAccess={requestAccess}>
                            Animal Directory
                        </ProtectedLink>
                    </li>

                    <li>
                        <ProtectedLink to="/contact" requestAccess={requestAccess}>
                            Contact Us
                        </ProtectedLink>
                    </li>

                    {!loading && !user && (
                        <li>
                            <button className="nav-button nav-login-button" type="button" onClick={openLogin}>
                                Log In / Sign Up
                            </button>
                        </li>
                    )}

                    {!loading && user && (
                        <>
                            <li>
                                <ProtectedLink to="/account" requestAccess={requestAccess}>
                                    Account
                                </ProtectedLink>
                            </li>

                            <li>
                                <button className="nav-button" type="button" onClick={handleLogout} disabled={busy}>
                                    {busy ? "Logging out..." : "Log Out"}
                                </button>
                            </li>
                        </>
                    )}
                </ul>
            </nav>

            {error && <p className="nav-notice error-message" role="alert">{error}</p>}
        </header>
    );
}
