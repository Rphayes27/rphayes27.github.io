import { useState } from "react";

import { useAuth } from "../context/AuthContext.jsx";
import { readableFirebaseError } from "../helpers.js";

function AuthForm({ mode, onSuccess }) {
    const { logIn, signUp } = useAuth();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmation, setConfirmation] = useState("");
    const [message, setMessage] = useState("");
    const [error, setError] = useState(false);
    const [busy, setBusy] = useState(false);

    async function handleSubmit(event) {
        event.preventDefault();
        setError(false);

        if (mode === "signup" && password !== confirmation) {
            setMessage("Passwords do not match.");
            setError(true);
            return;
        }

        if (mode === "signup" && password.length < 6) {
            setMessage("Password must be at least six characters.");
            setError(true);
            return;
        }

        setBusy(true);
        setMessage(mode === "signup" ? "Creating your account..." : "Logging in...");

        try {
            if (mode === "signup") {
                await signUp(email.trim(), password);
            } else {
                await logIn(email.trim(), password);
            }

            onSuccess();
        } catch (authError) {
            setError(true);
            setMessage(readableFirebaseError(authError));
        } finally {
            setBusy(false);
        }
    }

    return (
        <form className="contact-form auth-dialog-form" onSubmit={handleSubmit}>
            <div className="form-group">
                <label htmlFor="auth-email">Email</label>

                <input
                    id="auth-email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={event => setEmail(event.target.value)}
                />
            </div>

            <div className="form-group">
                <label htmlFor="auth-password">Password</label>

                <input
                    id="auth-password"
                    type="password"
                    autoComplete={mode === "signup" ? "new-password" : "current-password"}
                    minLength={mode === "signup" ? 6 : undefined}
                    required
                    value={password}
                    onChange={event => setPassword(event.target.value)}
                />
            </div>

            {mode === "signup" && (
                <div className="form-group">
                    <label htmlFor="auth-confirm-password">Confirm Password</label>

                    <input
                        id="auth-confirm-password"
                        type="password"
                        autoComplete="new-password"
                        minLength={6}
                        required
                        value={confirmation}
                        onChange={event => setConfirmation(event.target.value)}
                    />
                </div>
            )}

            <button className="contact-button" type="submit" disabled={busy}>
                {busy ? "Working..." : mode === "signup" ? "Create Account" : "Log In"}
            </button>

            <p className={`form-message ${error ? "error-message" : ""}`} aria-live="polite" role="status">
                {message}
            </p>
        </form>
    );
}

export default function AuthModal({ modal, onClose, onSuccess }) {
    const [mode, setMode] = useState(modal.mode === "prompt" ? "prompt" : "login");

    function showForm(nextMode) {
        setMode(nextMode);
    }

    return (
        <div className="auth-backdrop" onMouseDown={event => {
            if (event.target === event.currentTarget) onClose();
        }}>
            <section
                className="auth-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="auth-modal-title"
                onKeyDown={event => {
                    if (event.key === "Escape") onClose();
                }}
            >
                {mode === "prompt" ? (
                    <>
                        <h2 id="auth-modal-title">Login Required</h2>

                        <p>You must log in to continue.</p>

                        <div className="login-dialog-actions">
                            <button type="button" className="dialog-cancel-button" onClick={onClose}>
                                Not Now
                            </button>

                            <button type="button" className="dialog-login-button" onClick={() => showForm("login")}>
                                Log In / Sign Up
                            </button>
                        </div>
                    </>
                ) : (
                    <>
                        <h2 id="auth-modal-title">{mode === "signup" ? "Create an Account" : "Log In"}</h2>

                        <div className="auth-dialog-tabs" role="group" aria-label="Choose login or signup">
                            <button
                                type="button"
                                className={`auth-tab-button ${mode === "login" ? "active" : ""}`}
                                onClick={() => showForm("login")}
                            >
                                Log In
                            </button>

                            <button
                                type="button"
                                className={`auth-tab-button ${mode === "signup" ? "active" : ""}`}
                                onClick={() => showForm("signup")}
                            >
                                Sign Up
                            </button>
                        </div>

                        <AuthForm key={mode} mode={mode} onSuccess={onSuccess} />

                        <div className="login-dialog-actions">
                            <button type="button" className="dialog-cancel-button" onClick={onClose}>
                                Cancel
                            </button>
                        </div>
                    </>
                )}
            </section>
        </div>
    );
}
