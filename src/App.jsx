import { useState, useEffect } from "react";
import Education from "./components/Education/Education";
import Experience from "./components/Experience/Experience";
import Main from "./components/Main/Main";
import Navbar from "./components/Navbar/Navbar";
import Projects from "./components/Projects/Projects";
import Footer from "./components/Footer/Footer";
import ParticlesBackground from "./components/ParticlesBackground";

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading for initial animations
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen bg-[#090017]">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-[#7e61e7] border-t-transparent rounded-full animate-spin"></div>
          <div className="absolute top-0 left-0 w-16 h-16 border-4 border-transparent border-t-[#a993fe] rounded-full animate-spin"></div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#1a0639] via-[#090017] to-[#05000f]"></div>
      <Navbar />
      <ParticlesBackground />
      <div className="max-w-[1300px] mx-auto relative px-4 lg:px-6">
        <Main />
        <Education />
        <Experience />
        <Projects />
      </div>
      <Footer />
    </>
  );
}

export default App;
