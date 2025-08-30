import React from 'react';
import { motion } from 'framer-motion';

const Header = () => {
  return (
    <motion.header
      className="bg-gradient-to-r from-red-700 to-red-900 text-white p-4 md:p-6 shadow-lg"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 50, damping: 10 }}
    >
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center text-center md:text-left">
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-2 md:mb-0">
          <span className="block">¡ALERTA INFORMATIVA!</span>
          <span className="block text-xl md:text-2xl mt-1">Augusto Grimaldo Velazquez y Xperto Trader</span>
        </h1>
        <nav className="mt-3 md:mt-0">
          <ul className="flex flex-wrap justify-center space-x-4 md:space-x-6 text-base md:text-lg font-medium">
            <motion.li whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
              <a href="#historia" className="hover:text-red-200 transition-colors duration-300">Mi Historia</a>
            </motion.li>
            <motion.li whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
              <a href="#evidencias" className="hover:text-red-200 transition-colors duration-300">Evidencias</a>
            </motion.li>
            <motion.li whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
              <a href="#comentarios" className="hover:text-red-200 transition-colors duration-300">Comentarios</a>
            </motion.li>
            <motion.li whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
              <a href="#contacto" className="hover:text-red-200 transition-colors duration-300">Contacto</a>
            </motion.li>
          </ul>
        </nav>
      </div>
    </motion.header>
  );
};

export default Header;