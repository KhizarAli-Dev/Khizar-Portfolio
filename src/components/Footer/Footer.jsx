import React from "react";
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from "react-icons/fa";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="py-16 px-4 bg-[#0a0419] border-t border-[#342864]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="section-title">Get In Touch</h2>
          <p className="text-gray-400 max-w-2xl mx-auto mb-8">
            I'm currently available for freelance work. If you have a project that you want to get started or think you need my help with something, then get in touch.
          </p>
          <a 
            href="mailto:khizar@example.com" 
            className="contact-btn inline-block"
          >
            Contact Me
          </a>
        </div>

        <div className="flex justify-center gap-6 mb-12">
          <a 
            href="https://github.com/KhizarAli-Dev" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-12 h-12 flex items-center justify-center rounded-full bg-[#130f2a] border border-[#342864] text-white hover:bg-[#7e61e7] transition-colors duration-300"
          >
            <FaGithub size={20} />
          </a>
          <a 
            href="https://www.linkedin.com/in/muhammad-khizar-ali-50b530324/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-12 h-12 flex items-center justify-center rounded-full bg-[#130f2a] border border-[#342864] text-white hover:bg-[#7e61e7] transition-colors duration-300"
          >
            <FaLinkedin size={20} />
          </a>

          <a 
            href="mailto:khizarali.dev@gmail.com" 
            className="w-12 h-12 flex items-center justify-center rounded-full bg-[#130f2a] border border-[#342864] text-white hover:bg-[#7e61e7] transition-colors duration-300"
          >
            <FaEnvelope size={20} />
          </a>
        </div>

        <div className="text-center border-t border-[#342864] pt-8">
          <p className="text-gray-400 text-sm">
            © {currentYear} Khizar Ali. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;