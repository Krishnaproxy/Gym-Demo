import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import Programs from "./components/sections/Programs";
import Trainers from "./components/sections/Trainers";
import Pricing from "./components/sections/Pricing";
import MobileStickyCTA from "./components/MobileStickyCTA";

function App() {
  return (
    <div className="min-h-screen bg-[#0f0f0f] text-white font-sans antialiased selection:bg-primary selection:text-white">
      <Navbar />

      <main>
        <Hero />
        <Programs />
        <Trainers />
        <Pricing />
      </main>

      <Footer />
      <MobileStickyCTA />
    </div>
  );
}

export default App;
