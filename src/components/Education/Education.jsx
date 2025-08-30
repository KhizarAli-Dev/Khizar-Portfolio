import React, { useEffect, useRef } from "react";

function Education() {
  const educationRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const boxes = entry.target.querySelectorAll('.box');
            boxes.forEach((box, index) => {
              setTimeout(() => {
                box.classList.add('animate-slideInRight');
              }, index * 200);
            });
          }
        });
      },
      { threshold: 0.1 }
    );

    if (educationRef.current) {
      observer.observe(educationRef.current);
    }

    return () => {
      if (educationRef.current) observer.unobserve(educationRef.current);
    };
  }, []);

  return (
    <section id="experience" className="w-full py-20 px-4 md:px-8 lg:px-16" ref={educationRef}>
      
      <main className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-6xl mx-auto">
        {/* Education Column */}
        <section className="col">
          <header className="title pb-5 pl-0 md:pl-8">
            <h2 className="text-white font-helvetica text-2xl flex items-center">
              <span className="w-8 h-0.5 bg-gradient-to-r from-[#a993fe] to-[#7e61e7] mr-4"></span>
              EDUCATION
            </h2>
          </header>

          <div className="contents pl-0 md:pl-8 border-l-2 border-[#342864]">
            <div className="box relative p-5 border border-[#342864] bg-[#130f2a] cursor-pointer transition-all duration-400 mb-5 rounded-[0.65rem] glass opacity-0">
              <div className="absolute -left-3 top-0 w-6 h-6 rounded-full bg-gradient-to-r from-[#a993fe] to-[#7e61e7]"></div>
              <h4 className="text-[#a993fe] relative">2021 - In Progress</h4>
              <h3 className="text-white text-[19px] py-2.5 px-0 font-helvetica">Diploma of Software Engineering</h3>
              <p className="text-gray-300 text-[17px] leading-[1.2]">
                Specialized training in Frontend Technologies, covering
                essential frameworks and library. Developed practical skills
                in building responsive web applications.
              </p>
            </div>

            <div className="box relative p-5 border border-[#342864] bg-[#130f2a] cursor-pointer transition-all duration-400 mb-5 rounded-[0.65rem] glass opacity-0">
              <div className="absolute -left-3 top-0 w-6 h-6 rounded-full bg-gradient-to-r from-[#a993fe] to-[#7e61e7]"></div>
              <h4 className="text-[#a993fe] relative">2023 - In Progress</h4>
              <h3 className="text-white text-[19px] py-2.5 px-0 font-helvetica">Intermediate (I.Com)</h3>
              <p className="text-gray-300 text-[17px] leading-[1.2]">HSC - Board of Intermediate Education, Karachi</p>
            </div>

            <div className="box relative p-5 border border-[#342864] bg-[#130f2a] cursor-pointer transition-all duration-400 mb-5 rounded-[0.65rem] glass opacity-0">
              <div className="absolute -left-3 top-0 w-6 h-6 rounded-full bg-gradient-to-r from-[#a993fe] to-[#7e61e7]"></div>
              <h4 className="text-[#a993fe] relative">2020 - 2021</h4>
              <h3 className="text-white text-[19px] py-2.5 px-0 font-helvetica">Matriculation (Commerce)</h3>
              <p className="text-gray-300 text-[17px] leading-[1.2]">SSC - Board of Secondary Education, Karachi</p>
            </div>
          </div>
        </section>

        {/* Experience Column */}
        <section className="col">
          <header className="title pb-5 pl-0 md:pl-8">
            <h2 className="text-white font-helvetica text-2xl flex items-center">
              <span className="w-8 h-0.5 bg-gradient-to-r from-[#a993fe] to-[#7e61e7] mr-4"></span>
              EXPERIENCE
            </h2>
          </header>

          <div className="contents pl-0 md:pl-8 border-l-2 border-[#342864]">
            <div className="box relative p-5 border border-[#342864] bg-[#130f2a] cursor-pointer transition-all duration-400 mb-5 rounded-[0.65rem] glass opacity-0">
              <div className="absolute -left-3 top-0 w-6 h-6 rounded-full bg-gradient-to-r from-[#a993fe] to-[#7e61e7]"></div>
              <h4 className="text-[#a993fe] relative">Present</h4>
              <h3 className="text-white text-[19px] py-2.5 px-0 font-helvetica">FrontEnd Developer (Universals Tech)</h3>
              <p className="text-gray-300 text-[17px] leading-[1.2]">
                I am currently working as a Frontend Developer, where I develop responsive web applications using React.js. I also work with JavaScript libraries to improve functionality and performance. My main focus is on building user-friendly interfaces and ensuring the applications work smoothly across different devices and browsers.
              </p>
            </div>

            <div className="box relative p-5 border border-[#342864] bg-[#130f2a] cursor-pointer transition-all duration-400 mb-5 rounded-[0.65rem] glass opacity-0">
              <div className="absolute -left-3 top-0 w-6 h-6 rounded-full bg-gradient-to-r from-[#a993fe] to-[#7e61e7]"></div>
              <h4 className="text-[#a993fe] relative">2022</h4>
              <h3 className="text-white text-[19px] py-2.5 px-0 font-helvetica">E-Project (Centre Assigned Project)</h3>
              <p className="text-gray-300 text-[17px] leading-[1.2]">
                Developed a personal portfolio website using React.js,
                showcasing a variety of web development skills and projects.
                The site is fully responsive, and Implemented various React
                packages to enhance functionality and user experience
              </p>
            </div>
          </div>
        </section>
      </main>
    </section>
  );
}

export default Education;