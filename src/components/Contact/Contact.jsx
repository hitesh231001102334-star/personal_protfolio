import { useState } from "react";
import { profile } from "../../data/portfolioData.jsx";
import "./Contact.css";

function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });
    const [status, setStatus] = useState({ type: "", text: "" });
    const [sending, setSending] = useState(false);

    function handleChange(event) {
        const { name, value } = event.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    }

    async function handleSubmit(event) {
        event.preventDefault();

        const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim();
        const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim();
        const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim();

        if (!serviceId || !templateId || !publicKey) {
            setStatus({
                type: "error",
                text: "EmailJS is not configured yet. Add your keys in the .env file.",
            });
            return;
        }

        setSending(true);
        setStatus({ type: "", text: "" });

        try {
            const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    service_id: serviceId,
                    template_id: templateId,
                    user_id: publicKey,
                    template_params: {
                        name: formData.name,
                        email: formData.email,
                        title: `Portfolio message from ${formData.name}`,
                        time: new Date().toLocaleString(),
                        reply_to: formData.email,
                        message: formData.message,
                    },
                }),
            });

            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(errorText || "Failed to send message.");
            }

            setStatus({
                type: "success",
                text: "Thanks for reaching out. Your message has been sent.",
            });
            setFormData({ name: "", email: "", message: "" });
        } catch (err) {
            setStatus({
                type: "error",
                text: err.message || "Could not send message. Please try again later.",
            });
        } finally {
            setSending(false);
        }
    }

    return (
        <section id="contact" className="section">
            <div className="container">
                <div className="section-header">
                    <span className="section-kicker">04 / Contact</span>
                    <h2 className="section-title">Get in touch</h2>
                </div>

                <div className="contact-grid">
                    <div className="contact-info">
                        <p className="contact-lead">
                            Feel free to reach out for project work, internship opportunities, or a
                            quick conversation about web development.
                        </p>

                        <dl className="contact-details">
                            <div className="contact-detail-item">
                                <dt>Email</dt>
                                <dd>
                                    <a href={`mailto:${profile.email}`}>{profile.email}</a>
                                </dd>
                            </div>
                            <div className="contact-detail-item">
                                <dt>Phone</dt>
                                <dd>
                                    <a href={`tel:${profile.phone.replace(/\s+/g, "")}`}>
                                        {profile.phone}
                                    </a>
                                </dd>
                            </div>
                            <div className="contact-detail-item">
                                <dt>Location</dt>
                                <dd>{profile.location}</dd>
                            </div>
                        </dl>
                    </div>

                    <form className="contact-form" onSubmit={handleSubmit}>
                        <div className="form-field">
                            <label htmlFor="contact-name">Name</label>
                            <input
                                id="contact-name"
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Your name"
                                required
                            />
                        </div>

                        <div className="form-field">
                            <label htmlFor="contact-email">Email</label>
                            <input
                                id="contact-email"
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="you@example.com"
                                required
                            />
                        </div>

                        <div className="form-field">
                            <label htmlFor="contact-message">Message</label>
                            <textarea
                                id="contact-message"
                                name="message"
                                rows="4"
                                value={formData.message}
                                onChange={handleChange}
                                placeholder="Write your message here"
                                required
                            />
                        </div>

                        <button type="submit" className="contact-submit" disabled={sending}>
                            {sending ? "Sending..." : "Send Message"}
                        </button>

                        {status.text && (
                            <p
                                className={`contact-status ${
                                    status.type === "error" ? "is-error" : "is-success"
                                }`}
                                role="status"
                            >
                                {status.text}
                            </p>
                        )}
                    </form>
                </div>
            </div>
        </section>
    );
}

export default Contact;
