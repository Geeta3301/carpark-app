
import Header from "../components/Header";

function Home() {
    return (
        <div className="home-container">

        {/* Header */}
        <Header />

        {/* section 1 */}
        <section>
            <h1>Hi there, let's find a spot for you</h1>
        </section>

        {/* Search Bar */}
        <section>Search Bar</section>

        {/* Category Filters */}
        <section> Category Filters</section>

        {/* Parking*/}
        <section> Parking Nearby</section>

        {/* Bottom Navigation */}
        <nav>Bottom Navigation</nav>

        </div>
    );
}
    
export default Home;
