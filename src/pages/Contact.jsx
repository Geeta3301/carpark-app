import { Clock3, Mail, MapPin, Phone } from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "../components/Contact.css";

const contactOptions = [
    {
        icon: Mail,
        label: "Email us",
        value: "info@carpark.com",
        href: "mailto:info@carpark.com",
        description: "For general enquiries and support",
    },
    {
        icon: Phone,
        label: "Call us",
        value: "+65 1234 5678",
        href: "tel:+6512345678",
        description: "Speak with our support team",
    },
];

function Contact({role, setRole}) {
    return (
        <div className="contact-page">
            <Header  role={role} setRole={setRole} />

            <section className="contact-header">
                <div className="contact-header-content">
                    <span className="contact-label">WE’RE HERE TO HELP</span>
                    <h1>Get in touch</h1>
                    <p>
                        Have a question about parking or need a hand with a booking?
                        Our team is happy to help.
                    </p>
                </div>
            </section>

            <main className="contact-main">
                <section className="contact-intro">
                    <div>
                        <h2>Contact our team</h2>
                        <p>
                            Reach out using the details below and we’ll help you get
                            back on the road.
                        </p>
                    </div>
                    <span className="contact-intro-icon" aria-hidden="true">
                        <Mail size={24} />
                    </span>
                </section>

                <div className="contact-grid">
                    {contactOptions.map(({ icon: Icon, label, value, href, description }) => (
                        <article className="contact-card" key={label}>
                            <span className="contact-card-icon" aria-hidden="true">
                                <Icon size={22} />
                            </span>
                            <div>
                                <h3>{label}</h3>
                                <a href={href}>{value}</a>
                                <p>{description}</p>
                            </div>
                        </article>
                    ))}
                </div>

                <section className="contact-details">
                    <div className="contact-detail">
                        <span className="contact-detail-icon" aria-hidden="true">
                            <MapPin size={21} />
                        </span>
                        <div>
                            <h3>Visit us</h3>
                            <p>123 Car Park Street, Singapore 123456</p>
                        </div>
                    </div>
                    <div className="contact-detail">
                        <span className="contact-detail-icon" aria-hidden="true">
                            <Clock3 size={21} />
                        </span>
                        <div>
                            <h3>Support hours</h3>
                            <p>Monday to Friday, 9:00 AM – 6:00 PM</p>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}

export default Contact;
