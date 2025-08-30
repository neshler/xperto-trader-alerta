import React from 'react';
import { motion } from 'framer-motion';

const Section = ({ id, title, children }) => {
  return (
    <motion.section
      id={id}
      className="py-12 px-4 bg-white shadow-xl rounded-lg mb-8"
      initial={{ opacity: 1, y: 0 }} // Sin animación de entrada
      animate={{ opacity: 1, y: 0 }} // Sin animación de entrada
      // Se eliminan viewport y transition
    >
      <div className="container mx-auto">
        <h2 className="text-4xl font-bold text-gray-800 mb-8 text-center border-b-4 border-red-500 pb-4">
          {title}
        </h2>
        {children}
      </div>
    </motion.section>
  );
};

export default Section;