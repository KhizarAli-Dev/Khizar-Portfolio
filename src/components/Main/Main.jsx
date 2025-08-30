import React, { useEffect, useRef } from "react";
import { TypeAnimation } from "react-type-animation";
import { Slide, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Toast from "../Toast/Toast";

function Main() {
  const mainRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fadeIn");
          }
        });
      },
      { threshold: 0.1 }
    );

    if (mainRef.current) {
      observer.observe(mainRef.current);
    }
    if (imageRef.current) {
      observer.observe(imageRef.current);
    }

    return () => {
      if (mainRef.current) observer.unobserve(mainRef.current);
      if (imageRef.current) observer.unobserve(imageRef.current);
    };
  }, []);

  const handleDownload = () => {
    const resumePath = "/cv/cv.pdf";
    const link = document.createElement("a");
    link.href = resumePath;
    link.download = "Khizar_Ali_Resume.pdf";

    link.click();
    toast.success("Your Downloading Started!", {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
      transition: Slide,
    });
  };
  
  return (
    <section className="flex items-center relative min-h-screen pt-20" id="main">
      {/* Animated background elements */}
      <div className="hidden md:block w-[28.125rem] h-[28.125rem] rounded-[28.125rem] bg-[#7c66e3] absolute -z-10 blur-[225px] top-[-3rem] left-[-3rem] animate-float"></div>
      <div className="hidden md:block w-[28.125rem] h-[28.125rem] rounded-[28.125rem] bg-[#7c66e3] absolute -z-10 blur-[225px] bottom-8 right-0 animate-float" style={{animationDelay: '1.5s'}}></div>

      <div className="flex-1 opacity-0" ref={mainRef}>
        <div>
          <h2 className="text-3.5xl md:text-5xl font-semibold leading-[5rem] mb-4">Hi, I'm <span className="gradient-text">Khizar Ali</span></h2>
          <TypeAnimation
            sequence={[
              "Design.",
              500,
              "Design. Develop.",
              500,
              "Design. Develop. Deploy. with React",
              500,
              "",
              500,
              "React Excellence and Building | Tomorrow's Web Today with React",
              100,
              "From Concept to Code",
              500,
            ]}
            wrapper="h1"
            repeat={Infinity}
            className="text-xl md:text-2xl text-gray-300"
          />
          <p className="mt-4 text-gray-400 max-w-lg">
            A passionate Frontend Developer specializing in building exceptional digital experiences with React.js and modern web technologies.
          </p>
        </div>
        <div className="flex gap-4 mt-8">
          <button
            className="contact-btn"
            onClick={handleDownload}
          >
            Download Resume
          </button>
          <a href="#projects" className="px-8 py-2 border border-[#a993fe] text-white rounded-sm hover:bg-[#a993fe] hover:text-black transition-colors duration-300">
            View Projects
          </a>
        </div>
        <Toast/>
      </div>

      <div className="flex-1 flex flex-col items-center gap-8 mt-20 opacity-0" ref={imageRef}>
        <div className="relative">
          <div className="absolute -inset-4 bg-gradient-to-r from-[#a993fe] to-[#7e61e7] rounded-[40px] blur-lg opacity-30 animate-pulse"></div>
          <img 
            src="/assets/images/img1.jfif" 
            alt="Main" 
            className="w-[16rem] h-[16rem] md:w-[20rem] md:h-[20rem] lg:w-[25rem] lg:h-[25rem] rounded-[40px] transition-all duration-300 ease-in-out hover:translate-y-[-0.65rem] relative z-10" 
          />
        </div>

        <div className="flex gap-8 flex-wrap justify-center">
          <div className="tech-icon">
            <img src="/assets/images/react.png" alt="React" />
          </div>
          <div className="tech-icon">
            <img src="/assets/images/js.png" alt="JavaScript" />
          </div>
          <div className="tech-icon">
            <img src="/assets/images/html.png" alt="HTML" />
          </div>
          <div className="tech-icon">
            <img src="/assets/images/css.png" alt="CSS" />
          </div>
          <div className="tech-icon">
            <img src="/assets/images/bs.png" alt="Bootstrap" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Main;