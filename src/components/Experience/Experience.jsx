import React, { useEffect, useRef } from "react";

function Experience() {
  const skillsRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll('.skill-card');
            cards.forEach((card, index) => {
              setTimeout(() => {
                card.classList.add('animate-fadeIn');
              }, index * 100);
            });
          }
        });
      },
      { threshold: 0.1 }
    );

    if (skillsRef.current) {
      observer.observe(skillsRef.current);
    }

    return () => {
      if (skillsRef.current) observer.unobserve(skillsRef.current);
    };
  }, []);

  return (
    <section className="py-20 px-4 md:px-8 lg:px-16 bg-[#090017]" id="skills" ref={skillsRef}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#a993fe] to-[#7e61e7]">Skills</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Here are the technologies and tools I work with to create amazing digital experiences
          </p>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          <div className="skill-card opacity-0 group">
            <div className="w-16 h-16 md:w-20 md:h-20 mx-auto mb-4 bg-[#130f2a] rounded-xl flex items-center justify-center group-hover:bg-[#1d163d] transition-colors duration-300">
              <img src="/assets/images/html.png" alt="HTML" className="w-10 h-10 md:w-12 md:h-12" />
            </div>
            <h3 className="text-lg font-semibold mb-2 text-white group-hover:text-[#a993fe] transition-colors duration-300">HTML</h3>
            <p className="text-sm text-gray-400 text-center">
              Proficient in crafting well-structured, semantic HTML for building accessible web pages.
            </p>
          </div>
          
          <div className="skill-card opacity-0 group">
            <div className="w-16 h-16 md:w-20 md:h-20 mx-auto mb-4 bg-[#130f2a] rounded-xl flex items-center justify-center group-hover:bg-[#1d163d] transition-colors duration-300">
              <img src="/assets/images/css.png" alt="CSS" className="w-10 h-10 md:w-12 md:h-12" />
            </div>
            <h3 className="text-lg font-semibold mb-2 text-white group-hover:text-[#a993fe] transition-colors duration-300">CSS</h3>
            <p className="text-sm text-gray-400 text-center">
              Skilled in using modern CSS techniques, including Flexbox, Grid, and responsive design.
            </p>
          </div>
          
          <div className="skill-card opacity-0 group">
            <div className="w-16 h-16 md:w-20 md:h-20 mx-auto mb-4 bg-[#130f2a] rounded-xl flex items-center justify-center group-hover:bg-[#1d163d] transition-colors duration-300">
              <img src="/assets/images/js.png" alt="JavaScript" className="w-10 h-10 md:w-12 md:h-12" />
            </div>
            <h3 className="text-lg font-semibold mb-2 text-white group-hover:text-[#a993fe] transition-colors duration-300">JavaScript</h3>
            <p className="text-sm text-gray-400 text-center">
              Strong foundation in JavaScript, with experience in creating dynamic, interactive web applications.
            </p>
          </div>
          
          <div className="skill-card opacity-0 group">
            <div className="w-16 h-16 md:w-20 md:h-20 mx-auto mb-4 bg-[#130f2a] rounded-xl flex items-center justify-center group-hover:bg-[#1d163d] transition-colors duration-300">
              <img src="/assets/images/bs.png" alt="Bootstrap" className="w-10 h-10 md:w-12 md:h-12" />
            </div>
            <h3 className="text-lg font-semibold mb-2 text-white group-hover:text-[#a993fe] transition-colors duration-300">Bootstrap</h3>
            <p className="text-sm text-gray-400 text-center">
              Skilled in leveraging Bootstrap for developing responsive, mobile-first web designs efficiently.
            </p>
          </div>
          
          <div className="skill-card opacity-0 group">
            <div className="w-16 h-16 md:w-20 md:h-20 mx-auto mb-4 bg-[#130f2a] rounded-xl flex items-center justify-center group-hover:bg-[#1d163d] transition-colors duration-300">
              <img src="/assets/images/tailwindcss.png" alt="Tailwind CSS" className="w-10 h-10 md:w-12 md:h-12" />
            </div>
            <h3 className="text-lg font-semibold mb-2 text-white group-hover:text-[#a993fe] transition-colors duration-300">Tailwind CSS</h3>
            <p className="text-sm text-gray-400 text-center">
              Experienced in using Tailwind CSS to build custom, utility-first designs with streamlined styling.
            </p>
          </div>
          
          <div className="skill-card opacity-0 group">
            <div className="w-16 h-16 md:w-20 md:h-20 mx-auto mb-4 bg-[#130f2a] rounded-xl flex items-center justify-center group-hover:bg-[#1d163d] transition-colors duration-300">
              <img src="/assets/images/react.png" alt="React" className="w-10 h-10 md:w-12 md:h-12" />
            </div>
            <h3 className="text-lg font-semibold mb-2 text-white group-hover:text-[#a993fe] transition-colors duration-300">React JS</h3>
            <p className="text-sm text-gray-400 text-center">
              Competent in developing single-page applications with React.js, focusing on component-based architecture.
            </p>
          </div>
          
          <div className="skill-card opacity-0 group">
            <div className="w-16 h-16 md:w-20 md:h-20 mx-auto mb-4 bg-[#130f2a] rounded-xl flex items-center justify-center group-hover:bg-[#1d163d] transition-colors duration-300">
              <img src="/assets/images/next.png" alt="Next JS" className="w-10 h-10 md:w-12 md:h-12" />
            </div>
            <h3 className="text-lg font-semibold mb-2 text-white group-hover:text-[#a993fe] transition-colors duration-300">Next JS</h3>
            <p className="text-sm text-gray-400 text-center">
              Familiar with using Next.js for server-side rendering, static site generation, and SEO-friendly applications.
            </p>
          </div>
          
          <div className="skill-card opacity-0 group">
            <div className="w-16 h-16 md:w-20 md:h-20 mx-auto mb-4 bg-[#130f2a] rounded-xl flex items-center justify-center group-hover:bg-[#1d163d] transition-colors duration-300">
              <img src="/assets/images/git.png" alt="Git" className="w-10 h-10 md:w-12 md:h-12" />
            </div>
            <h3 className="text-lg font-semibold mb-2 text-white group-hover:text-[#a993fe] transition-colors duration-300">Git/Github</h3>
            <p className="text-sm text-gray-400 text-center">
              Proficient in version control using Git, with experience in managing code repositories and collaboration.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;