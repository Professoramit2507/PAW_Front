import Navber from "../../Components/Navber";
import Footer from "../../Components/Footer";

export default function SiteLayout({ children }) {
    return (
        <div className="flex flex-col min-h-screen">
            <header>
                <Navber />
            </header>
            <main className="flex-grow">
                {children}
            </main>
            <footer>
                <Footer />
            </footer>
        </div>
    );
}
