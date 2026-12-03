import Header from "../components/Header";
import Footer from "../components/Footer";

function Explore() {
    return (
        <div>
            {/* Keep the shared header and footer available on every page. */}
            <Header />
            <main>
                {/* Explore page content will be added here. */}
                <h1>Explore</h1>
                <p>Explore car parks near you.</p>
            </main>
            <Footer />
        </div>
    );
}

export default Explore;