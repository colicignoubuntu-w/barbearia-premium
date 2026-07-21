import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Services from "../components/Services";
import Gallery from "../components/Gallery";
import GoogleMap from "../components/GoogleMap";
import Footer from "../components/Footer";
import WhatsAppButton from "../components/WhatsAppButton";
import Contact from "../components/Contact";


function Home() {

  return (

    <>

      <Navbar />


      <div id="inicio">
        <Hero />
      </div>


      <div id="sobre">
        <About />
      </div>


      <div id="servicos">
        <Services />
      </div>


      <div id="galeria">
        <Gallery />
      </div>


      <div id="mapa">
        <GoogleMap />
      </div>


      <div id="contato">
        <Contact />
      </div>


      <Footer />


      <WhatsAppButton />


    </>

  );

}


export default Home;