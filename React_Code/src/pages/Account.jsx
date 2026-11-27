import { useState } from "react";
import { EmailAuthProvider, reauthenticateWithCredential, updatePassword } from "firebase/auth";

import { useAuth } from "../context/AuthContext.jsx";
import { readableFirebaseError } from "../helpers.js";

export default function Account() {
    const { user } = useAuth();
    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [busy, setBusy] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState(false);

    async function handleChangePassword(event) {
        event.preventDefault();
        setError(false);

        if (newPassword !== confirmPassword) {
            setMessage("New passwords do not match.");
            setError(true);
            return;
        }

        if (newPassword.length < 6) {
            setMessage("New password must have at least six characters.");
            setError(true);
            return;
        }

        if (!user?.email) {
            setMessage("Please log in again to change your password.");
            setError(true);
            return;
        }

        setBusy(true);
        setMessage("Updating your password...");

        try {
            const credential = EmailAuthProvider.credential(user.email, currentPassword);

            await reauthenticateWithCredential(user, credential);
            await updatePassword(user, newPassword);

            setCurrentPassword("");
            setNewPassword("");
            setConfirmPassword("");
            setMessage("Your password was updated successfully.");
        } catch (passwordError) {
            setError(true);
            setMessage(readableFirebaseError(passwordError));
        } finally {
            setBusy(false);
        }
    }

    return (
        <main className="contact-information">
            <section className="contact-introduction">
                <h1>Your Account</h1>

                <p>Signed in as <strong>{user?.email || "Signed-in user"}</strong></p>

                <p>Change your password below. You'll need your current password.</p>
            </section>

            <section className="contact-card">
                <h2>Change Password</h2>

                <form className="contact-form" onSubmit={handleChangePassword}>
                    <div className="form-group">
                        <label htmlFor="current-password">Current Password</label>

                        <input id="current-password" type="password" autoComplete="current-password" required value={currentPassword} onChange={event => setCurrentPassword(event.target.value)} />
                    </div>

                    <div className="form-group">
                        <label htmlFor="new-password">New Password</label>

                        <input id="new-password" type="password" autoComplete="new-password" minLength="6" required value={newPassword} onChange={event => setNewPassword(event.target.value)} />
                    </div>

                    <div className="form-group">
                        <label htmlFor="confirm-new-password">Confirm New Password</label>

                        <input id="confirm-new-password" type="password" autoComplete="new-password" minLength="6" required value={confirmPassword} onChange={event => setConfirmPassword(event.target.value)} />
                    </div>

                    <button className="contact-button" type="submit" disabled={busy}>
                        {busy ? "Updating..." : "Update Password"}
                    </button>
                </form>

                <p className={`form-message ${error ? "error-message" : "success-message"}`} role="status" aria-live="polite">
                    {message}
                </p>
            </section>
        </main>
    );
}
