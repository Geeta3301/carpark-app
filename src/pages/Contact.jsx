import Header from "../components/Header";
import Footer from "../components/Footer";

function Contact() {
    return (
        <div>
            {/* Keep the shared header and footer available on every page. */}
            <Header />
            <main>
                {/* Contact page content will be added here. */}
                <h1>Contact</h1>
                <p>Contact us for help with your parking.</p>
            </main>
            <Footer />
        </div>
    );
}

export default Contact;