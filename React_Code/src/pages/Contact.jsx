import { useState } from "react";
import { push, ref, serverTimestamp, set } from "firebase/database";

import { useAuth } from "../context/AuthContext.jsx";
import { database } from "../firebase.js";
import { readableFirebaseError } from "../helpers.js";

const initialValues = {
    name: "",
    email: "",
    subject: "",
    reason: "",
    message: ""
};

export default function Contact() {
    const { user } = useAuth();
    const [values, setValues] = useState(initialValues);
    const [busy, setBusy] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState(false);

    function updateField(event) {
        const { name, value } = event.target;
        setValues(previous => ({ ...previous, [name]: value }));
    }

    async function submitContact(event) {
        event.preventDefault();
        setError(false);

        if (!user) {
            setMessage("You must log in before sending a message.");
            setError(true);
            return;
        }

        if (!values.name.trim() || !values.email.trim() || !values.message.trim()) {
            setMessage("Please fill out your name, email, and message.");
            setError(true);
            return;
        }

        setBusy(true);
        setMessage("Sending your message...");

        try {
            const messageRef = push(ref(database, "contactMessages"));

            await set(messageRef, {
                userId: user.uid,
                name: values.name.trim(),
                email: values.email.trim(),
                subject: values.subject.trim(),
                reason: values.reason,
                message: values.message.trim(),
                submittedAt: serverTimestamp()
            });

            setValues(initialValues);
            setMessage("Your message was received and saved. Thank you!");
        } catch (submissionError) {
            setError(true);
            setMessage(readableFirebaseError(submissionError));
        } finally {
            setBusy(false);
        }
    }

    return (
        <main className="contact-information">
            <section className="contact-introduction">
                <h1>Contact Us</h1>

                <p>
                    Have any questions, comments, or concerns? Contact us here by entering your information below. Whether
                    you have a question about the animals featured on our website, want to share feedback, or simply want to
                    learn more, we would love to hear from you.
                </p>
            </section>

            <section className="contact-card">
                <form className="contact-form" onSubmit={submitContact}>
                    <div className="form-group">
                        <label htmlFor="contact-name">Name</label>

                        <input id="contact-name" name="name" type="text" required placeholder="Enter your name" value={values.name} onChange={updateField} />
                    </div>

                    <div className="form-group">
                        <label htmlFor="contact-email">Email</label>

                        <input id="contact-email" name="email" type="email" required placeholder="Enter your email" value={values.email} onChange={updateField} />
                    </div>

                    <div className="form-group">
                        <label htmlFor="contact-subject">Subject</label>

                        <input id="contact-subject" name="subject" type="text" placeholder="Enter a subject" value={values.subject} onChange={updateField} />
                    </div>

                    <div className="form-group">
                        <label htmlFor="contact-reason">Reason for Contact</label>

                        <select id="contact-reason" name="reason" value={values.reason} onChange={updateField}>
                            <option value="">Select a reason</option>
                            <option value="question">General Question</option>
                            <option value="animal">Question About an Animal</option>
                            <option value="feedback">Website Feedback</option>
                            <option value="other">Other</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="contact-message-input">Message</label>

                        <textarea id="contact-message-input" name="message" rows="8" required placeholder="Enter your message here" value={values.message} onChange={updateField} />
                    </div>

                    <button type="submit" className="contact-button" disabled={busy}>
                        {busy ? "Sending..." : "Send Message"}
                    </button>
                </form>

                <p className={`form-message ${error ? "error-message" : "success-message"}`} role="status" aria-live="polite">
                    {message}
                </p>
            </section>
        </main>
    );
}
