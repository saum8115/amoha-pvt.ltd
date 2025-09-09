import React, { useState, useEffect } from 'react';
import { Link as ScrollLink } from 'react-scroll'; 
import logo from '../assets/logo.png';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter, } from 'react-icons/fa';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = ['process', 'clients', 'contact'];

  return (
    <header
      className={`fixed w-full top-0 z-50 transition-all duration-300 
        ${scrolled ? 'bg-white/90 shadow-md backdrop-blur-md' : 'bg-white/70'}`}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between p-4">
        {/* Logo */}
        <div className="flex items-center cursor-pointer">
          <img src={logo} alt="AMOHA Logo" className="w-10 h-10 mr-2" />
          <span className="text-xl font-bold text-gray-800 hover:text-orange-500 transition">
            AMOHA Automotives
          </span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6">
          <ScrollLink
            to="services"
            smooth={true}
            duration={700}
            offset={-70}
            className="text-gray-800 hover:text-orange-500 transition relative group cursor-pointer"
          >
            Services
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-orange-500 group-hover:w-full transition-all"></span>
          </ScrollLink>

          {navItems.map((item) => (
            <ScrollLink
              key={item}
              to={item}
              smooth={true}
              duration={700}
              offset={-70}
              className="text-gray-800 hover:text-orange-500 transition relative group cursor-pointer"
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-orange-500 group-hover:w-full transition-all"></span>
            </ScrollLink>
          ))}

          {/* Desktop Social Icons */}
          <div className="flex space-x-3 ml-6">
 <a href="https://in.linkedin.com/"
 target="_blank" 
 rel="noopener noreferrer" 
 className="bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700 transition">
  <FaLinkedinIn size={18}/>
  </a>
            <a href="https://x.com/" 
            target="_blank"
             rel="noopener noreferrer" 
             className="bg-sky-500 text-white p-2 rounded-full hover:bg-sky-600 transition">
              <FaTwitter size={18} />
              </a>
            <a href="https://www.facebook.com/?_rdr" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="bg-blue-500 text-white p-2 rounded-full hover:bg-blue-600 transition">
              <FaFacebookF size={18} />
              </a>
               <a href="https://www.instagram.com/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="bg-red-400 text-white p-2 rounded-full hover:bg-red-500 transition">
              <FaInstagram size={18} />
              </a>
            
          </div>
        </nav>

        {/* Mobile Hamburger Menu */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="focus:outline-none text-gray-800"
            type="button" // important to prevent default form/button reload
          >
            {isOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/>
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"/>
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <nav className="md:hidden bg-white/90 px-4 pb-4 space-y-2 backdrop-blur-sm">
          <ScrollLink
            to="services"
            smooth={true}
            duration={700}
            offset={-70}
            onClick={() => setIsOpen(false)}
            className="block text-gray-800 hover:text-orange-500 transition cursor-pointer"
          >
            Services
          </ScrollLink>

          {navItems.map((item) => (
            <ScrollLink
              key={item}
              to={item}
              smooth={true}
              duration={700}
              offset={-70}
              onClick={() => setIsOpen(false)}
              className="block text-gray-800 hover:text-orange-500 transition cursor-pointer"
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </ScrollLink>
          ))}

          {/* Mobile Social Icons */}
<div className="flex space-x-3 ml-6">
 <a href="https://in.linkedin.com/"
 target="_blank" 
 rel="noopener noreferrer" 
 className="bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700 transition">
  <FaLinkedinIn size={18}/>
  </a>
            <a href="https://x.com/" 
            target="_blank"
             rel="noopener noreferrer" 
             className="bg-sky-500 text-white p-2 rounded-full hover:bg-sky-600 transition">
              <FaTwitter size={18} />
              </a>
            <a href="https://www.facebook.com/?_rdr" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="bg-blue-500 text-white p-2 rounded-full hover:bg-blue-600 transition">
              <FaFacebookF size={18} />
              </a>
               <a href="" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="bg-red-400 text-white p-2 rounded-full hover:bg-red-500 transition">
              <FaInstagram size={18} />
              </a>
            
          </div>
        </nav>
      )}
    </header>
  );
}
