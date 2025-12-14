
import Hero from "./components/Home/hero";
import ProductSection from "./components/Home/ProductSection";
import ProductShowcase from "./components/Home/ProductShowcase";
import ScriptureSection from "./components/Home/Scripture";
import Navbar2 from "./components/Navbar2";
import Footer from "./components/Footer";


const Home = () => {
  return (
    <> 
    <Navbar2/>
        <Hero />
        <ProductSection/>
        <ProductShowcase/>
        <ScriptureSection />
    <Footer/>    
    </>
  );
};

export default Home;