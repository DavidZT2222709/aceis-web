import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaXmark, FaUserAstronaut, FaCode } from "react-icons/fa6";
import { Link } from 'react-router-dom';
import LogoBlanco from '../../assets/logoblanco.png';
import { navLinks } from '../../data/company';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed w-full z-50 transition-all duration-300 font-sans ${
          scrolled
            ? 'bg-[#0B1120]/90 backdrop-blur-md shadow-[0_4px_30px_rgba(0,255,255,0.1)] py-3 border-b border-cyan-500/20'
            : 'bg-[#0B1120] py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">

          <Link to="/" className="flex-shrink-0 flex items-center gap-2">
            <img
              src={LogoBlanco}
              alt="ACEIS Logo"
              className={`transition-all duration-300 ${scrolled ? 'h-10' : 'h-14'}`}
            />
            <span className={`font-bold tracking-wider text-white transition-all duration-300 hidden lg:block ${scrolled ? 'text-xl' : 'text-2xl'}`}>
              ACEIS
            </span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="text-gray-300 font-medium hover:text-cyan-400 transition-colors relative py-4 group"
              >
                {link.name}
                <span className="absolute bottom-2 left-0 w-0 h-0.5 bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)] transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <Link to="/contacto">
              <button className="hidden sm:flex items-center gap-2 px-6 py-2 rounded-md bg-transparent border-2 border-cyan-500 text-cyan-400 text-sm font-bold hover:bg-cyan-500 hover:text-[#0B1120] hover:shadow-[0_0_15px_rgba(34,211,238,0.6)] transition-all transform duration-300">
                <FaCode size={16} /> UNIRSE
              </button>
            </Link>

            <button
              className="md:hidden text-cyan-400 focus:outline-none p-2 hover:text-cyan-300 transition-colors"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <FaXmark size={28} /> : <FaBars size={28} />}
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-0 left-0 w-full h-screen bg-[#0B1120] z-40 flex flex-col items-center justify-center space-y-8 md:hidden"
          >
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>

            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="text-2xl font-mono font-bold text-gray-300 hover:text-purple-400 hover:scale-110 transition-all z-10"
                onClick={() => setIsOpen(false)}
              >
                <span className="text-cyan-500 mr-2">/</span>
                {link.name}
              </Link>
            ))}

            <Link to="/contacto" className="z-10" onClick={() => setIsOpen(false)}>
              <button className="mt-8 px-8 py-3 rounded-md bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-bold text-lg hover:from-cyan-400 hover:to-purple-500 hover:shadow-[0_0_20px_rgba(168,85,247,0.5)] transition-all flex items-center gap-2">
                <FaUserAstronaut /> QUIERO UNIRME
              </button>
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
