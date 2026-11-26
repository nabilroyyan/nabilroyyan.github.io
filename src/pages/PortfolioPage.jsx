import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Tools from "../components/Tools";
import Projects from "../components/Projects";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

const PortfolioPage = () => {
  return (
    <div className="w-full overflow-x-hidden bg-gradient-to-br from-gray-900 via-purple-900 to-indigo-900">
      <Navbar />
      <Hero />
      <About />
      <Tools />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
};

export default PortfolioPage;
