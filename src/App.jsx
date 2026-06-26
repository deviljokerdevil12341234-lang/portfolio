import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Contact from "./sections/Contact";
import { Toaster } from "react-hot-toast";
import Footer from "./components/Footer";
import ScrollProgress from "./components/ScrollProgress";
import { useEffect, useState } from "react";
import Loader from "./components/Loader";
import CustomCursor from "./components/CustomCursor";


function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="relative min-h-screen bg-black text-white overflow-hidden">
      
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-20 w-72 h-72 bg-cyan-400 rounded-full blur-[120px] opacity-20"></div>

        <div className="absolute bottom-20 right-20 w-72 h-72 bg-cyan-400 rounded-full blur-[120px] opacity-10"></div>
      </div>
      <CustomCursor />
      <ScrollProgress />
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: "#323946",
            color: "#fff",
            border: "1px solid #0ef",
          },
        }}
      />
      <Footer />
    </div>
  );
}

export default App;