import React from "react";

function MobileNav({ isOpen, toggleMenu }) {
  return (
    <div
      className={`fixed top-0 left-0 w-screen h-screen bg-black/70 z-[999] opacity-0 invisible -translate-x-full transition-all duration-300 ease-in-out shadow-[0_29px_80px_rgba(0,0,0,0.3)] ${
        isOpen ? "!opacity-100 !visible !translate-x-0" : ""
      }`}
      onClick={toggleMenu}
    >
      <div className="w-[75vw] h-screen bg-[#130f2a] p-8 backdrop-blur-md border-r border-[#342864]">
        <a href="#main" className="no-underline text-white flex items-center mb-10">
          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#a993fe] to-[#7e61e7] flex items-center justify-center mr-3">
            <span className="font-bold">K</span>
          </div>
          <h2 className="text-xl font-bold">Khizar<span className="text-[#a993fe]">.</span></h2>
        </a>

        <ul className="flex flex-col gap-8 list-none ml-0 mt-8">
          <li>
            <a className="menu-item text-lg" href="#main" onClick={toggleMenu}>
              Home
            </a>
          </li>
          <li>
            <a className="menu-item text-lg" href="#experience" onClick={toggleMenu}>
              Experience
            </a>
          </li>
          <li>
            <a className="menu-item text-lg" href="#skills" onClick={toggleMenu}>
              Skills
            </a>
          </li>
          <li>
            <a className="menu-item text-lg" href="#projects" onClick={toggleMenu}>
              Projects
            </a>
          </li>
          <li>
            <a className="menu-item text-lg" href="#contact" onClick={toggleMenu}>
              Contact Me
            </a>
          </li>
          <a href="#contact" onClick={toggleMenu}>
            <button className="contact-btn mt-4">Hire Me</button>
          </a>
        </ul>

        <div className="absolute bottom-8 left-8">
          <p className="text-sm text-gray-400">© {new Date().getFullYear()} Khizar Ali</p>
        </div>
      </div>
    </div>
  );
}

export default MobileNav;