import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <motion.footer
      className="bg-gray-900 text-gray-400 p-6 mt-12 shadow-inner"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1, duration: 0.5 }}
    >
      <div className="container mx-auto text-center text-sm">
        <p>&copy; {new Date().getFullYear()} Denuncia Xperto Trader. Todos los derechos reservados.</p>
        <p className="mt-2">Los relatos aquí publicados son responsabilidad exclusiva de sus autores y reflejan su opinión personal.</p>
      </div>
    </motion.footer>
  );
};

export default Footer;