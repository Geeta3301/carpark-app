import Header from "../components/Header";
import Footer from "../components/Footer";

function Contact({role, setRole}) {
    return (
        <div>
            {/* Keep the shared header and footer available on every page. */}
            <Header role={role} setRole={setRole}/>
            <main>
                {/* Contact page content will be added here. */}
                <h1>Contact</h1>
                <p>Contact us for help with your parking.</p>
                <p>Email: info@carpark.com</p>
                <p>Phone: +65 1234 5678</p>
                <p>Address: 123 Car Park Street, Singapore 123456</p>
            </main>
            <Footer />
        </div>
    );
}

export default Contact;