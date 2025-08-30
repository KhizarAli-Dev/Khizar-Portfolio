import React, { useState, useEffect } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import MobileNav from "../MobileNav/MobileNav";
import { IoClose } from "react-icons/io5";

function Navbar() {
  const [openMenu, setOpenMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const toggleMenu = () => {
    setOpenMenu(!openMenu);
  };

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      setScrolled(isScrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <MobileNav isOpen={openMenu} toggleMenu={toggleMenu} />
      <nav className={`py-2 px-8 fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-[#0a0419] backdrop-blur-md shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-[1300px] flex items-center justify-between py-4 px-8 mx-auto">
          <a href="#main" className="no-underline text-white flex items-center">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#a993fe] to-[#7e61e7] flex items-center justify-center mr-3">
              <span className="font-bold">K</span>
            </div>
            <h2 className="text-xl font-bold">Khizar<span className="text-[#a993fe]">.</span></h2>
          </a>

          <ul className="hidden md:flex items-center gap-4 list-none m-0 p-0">
            <li className="mx-4">
              <a className="menu-item" href="#main">
                Home
              </a>
            </li>
            <li className="mx-4">
              <a className="menu-item" href="#experience">
                Experience
              </a>
            </li>
            <li className="mx-4">
              <a className="menu-item" href="#skills">
                Skills
              </a>
            </li>
            <li className="mx-4">
              <a className="menu-item" href="#projects">
                Projects
              </a>
            </li>
            <a href="#contact">
              <button className="contact-btn ml-4 animate-pulse-custom">Hire Me</button>
            </a>
          </ul>

          <button className="menu-btn md:hidden" onClick={toggleMenu}>
            {openMenu ? <IoClose /> : <GiHamburgerMenu />}
          </button>
        </div>
      </nav>
    </>
  );
}

export default Navbar;