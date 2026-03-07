import "./styles/main.scss";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Benefits from "./components/Benefits/Benefits";
import Pricing from "./components/Pricing/Pricing";
import Coverage from "./components/Coverage/Coverage";
import CTA from "./components/CTA/CTA";
import Footer from "./components/Footer/Footer";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Benefits />
      <Pricing />
      <Coverage />
      <CTA />
      <Footer />
    </>
  )
}

export default App;