import React, { useEffect, useRef } from "react";

function Projects() {
  const projectsRef = useRef(null);

  const projects = [
    {
      title: "Sanjalika Water Park",
      description:
        "Developed a responsive website for Sanjalika Water Park using HTML, CSS, JavaScript, and Bootstrap. Implemented dynamic features like image sliders and interactive elements to enhance user experience.",
      image: "/assets/images/project1.PNG",
      technologies: ["HTML", "CSS", "JavaScript", "Bootstrap"],
      liveLink: "https://mysanjalikawaterpark.netlify.app/",
    },
    {
      title: "Codes Coffee",
      description:
        "Built an elegant UI for a coffee-themed e-commerce concept using React, Tailwind CSS, and Framer Motion for smooth animations. Designed product sections, interactive hover effects, and transitions to enhance user experience.",
      image: "/assets/images/project2.png",
      technologies: ["React", "Tailwind CSS", "Framer Motion"],
      liveLink: "https://codes-coffee.netlify.app/",
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll(".project-card");
            cards.forEach((card, index) => {
              setTimeout(() => {
                card.classList.add("animate-slideInRight");
              }, index * 200);
            });
          }
        });
      },
      { threshold: 0.1 }
    );

    if (projectsRef.current) {
      observer.observe(projectsRef.current);
    }

    return () => {
      if (projectsRef.current) observer.unobserve(projectsRef.current);
    };
  }, []);

  return (
    <section id="projects" className="py-20 px-4 text-center" ref={projectsRef}>
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          My{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#a993fe] to-[#7e61e7]">
            Projects
          </span>
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Here are some of my recent projects that showcase my skills and
          expertise in web development.
        </p>
      </div>
      <div className="projects-grid flex flex-wrap justify-center items-center gap-8 max-w-6xl mx-auto">
        {projects.map((project, index) => (
          <div
            key={index}
            className="project-card bg-[#130f2a] rounded-xl overflow-hidden shadow-md transition-all duration-300 ease-in-out w-full max-w-[380px] glass opacity-0"
          >
            <div className="h-48 overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
              />
            </div>
            <div className="p-6">
              <a
                href={project.liveLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                <h3 className="project-title text-xl md:text-[1.5rem] mb-3 text-white font-bold hover:text-[#a993fe] transition-colors duration-300">
                  {project.title}
                </h3>
              </a>
              <p className="project-description text-base md:text-[1rem] text-gray-300 mb-4">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-5">
                {project.technologies.map((tech, techIndex) => (
                  <span
                    key={techIndex}
                    className="px-3 py-1 bg-[#342864] text-[#a993fe] text-xs rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex justify-between">
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative z-10 px-4 py-2 bg-gradient-to-r from-[#a993fe] to-[#7e61e7] text-white rounded-full text-sm hover:opacity-90 transition-opacity duration-300"
                >
                  Live Demo
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
