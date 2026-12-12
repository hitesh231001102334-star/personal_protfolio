import Navbar from "./components/Navbar/Navbar.jsx";
import Header from "./components/Header/Header.jsx";
import About from "./components/About/About.jsx";
import Education from "./components/Education/Education.jsx";
import Skills from "./components/Skills/Skills.jsx";
import Contact from "./components/Contact/Contact.jsx";
import Footer from "./components/Footer/Footer.jsx";

function App() {
    return (
        <>
            <Navbar />
            <main>
                <Header />
                <About />
                <Education />
                <Skills />
                <Contact />
            </main>
            <Footer />
        </>
    );
}

export default App;
