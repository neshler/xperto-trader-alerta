import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from './components/Header';
import Footer from './components/Footer';
import Section from './components/Section';
import CommentForm from './components/CommentForm';
import CommentList from './components/CommentList';

const App = () => {
  const images = [
    "https://4tsix0yujj.ufs.sh/f/2vMRHqOYUHc02Cc3LKOYUHc08RlPKQxI3XZ4t6JgMojATizq",
    "https://4tsix0yujj.ufs.sh/f/2vMRHqOYUHc0qPnCZavUMgOfLW4S62w7etx01aYAN8bRycsz",
    "https://4tsix0yujj.ufs.sh/f/2vMRHqOYUHc00qOILQoPyS6Nz5GRraqmfKLZjOQCH78nhAgu",
    "https://4tsix0yujj.ufs.sh/f/2vMRHqOYUHc0Xe0UYTq7MqavcHK34VzhrR2we8dDg6BAFCsl",
    "https://4tsix0yujj.ufs.sh/f/2vMRHqOYUHc0jTvPm7zprvgIPmTtsSNY2ecybAh5LloqCaQw",
    "https://4tsix0yujj.ufs.sh/f/2vMRHqOYUHc0G0c5RF218H2UmiVoIaLRWrsnGtKNMgQEykZY",
    "https://4tsix0yujj.ufs.sh/f/2vMRHqOYUHc0FRm7k1DzTWwmhl5UyNfsFj9RSnotvEAKeiMb",
    "https://4tsix0yujj.ufs.sh/f/2vMRHqOYUHc0wEnLFQ6bxP1T5XDmuZkHCc9hBg6RVIbyjU7F",
    "https://4tsix0yujj.ufs.sh/f/2vMRHqOYUHc05TmHgrlPJ2lHWg1yuOpCAfMUdoxrSLcIq6Z0",
    "https://4tsix0yujj.ufs.sh/f/2vMRHqOYUHc0GZFGSD218H2UmiVoIaLRWrsnGtKNMgQEykZY",
   //"https://4tsix0yujj.ufs.sh/f/2vMRHqOYUHc0EjAegHpMAYtFLWSDrwdC6mPuQOqy8zGja9l3",
    "https://4tsix0yujj.ufs.sh/f/2vMRHqOYUHc0pFnYHq789LiV6g1FsuhvBa0wlA7EzOrDJYMm"
  ];

  const [commentRefreshTrigger, setCommentRefreshTrigger] = useState(0);
  const [selectedImage, setSelectedImage] = useState(null);

  const handleCommentAdded = () => {
    setCommentRefreshTrigger(prev => prev + 1);
  };

  const openImageModal = (imageSrc) => {
    setSelectedImage(imageSrc);
  };

  const closeImageModal = () => {
    setSelectedImage(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-300 text-gray-900">
      <Header />

      <main className="container mx-auto px-4 py-8 max-w-5xl">
        <Section id="historia" title="Mi experiencia con Augusto Grimaldo Velazquez y Xperto Trader">
          <motion.p
            className="text-lg leading-relaxed mb-6 text-gray-700"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Mi experiencia con Xperto Trader, nombre con el que se presenta Augusto Grimaldo Velázquez (@xperto.trader2025 en TikTok), comenzó con la promesa de ganancias fáciles en opciones binarias. Mostraba solo supuestas operaciones ganadoras y un estilo de vida de “gurú” que convencía a cualquiera (despues me di cuenta que era pantalla verde y ese set no es real).
          </motion.p>
          <motion.p
            className="text-lg leading-relaxed mb-6 text-gray-700"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            Pagué $7,500 MXN por tres meses de su grupo VIP y deposité $10,000 MXN para operar. En la práctica, más del 70% de las operaciones terminaron en pérdidas. Muchos reclamaron y muchos terminaron expulsados del grupo, por que? por que todos quemamos cuentas. Pero con la promesa de "ahora si es la buena" y: "si no tienen dinero para invertir ya no operen..." invertí otros 10 mil.
          </motion.p>
          <motion.p
            className="text-lg leading-relaxed mb-6 text-gray-700"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            En apenas 10 días, perdí $27,500 MXN entre el grupo VIP y el capital invertido. En mi percepción, fui inducido a confiar en un sistema que nunca funcionó como se prometía. Por eso comparto este testimonio: para que otros investiguen a fondo antes de entregar dinero a Xperto Trader / Augusto Grimaldo Velázquez.
          </motion.p>
          <motion.p
            className="text-lg leading-relaxed mb-6 text-gray-700"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            Cuando intenté solicitar un reembolso por los meses de servicio no utilizados, recibí la respuesta de que la “garantía” solo aplicaba durante los primeros 7 días. Poco después fui eliminado del grupo VIP, pese a que todavía tenía tiempo pagado por adelantado. En mi opinión, esto fue una experiencia profundamente negativa y un recordatorio de que las promesas de dinero fácil casi siempre terminan mal.
          </motion.p>
          <motion.p
            className="text-lg leading-relaxed mb-6 text-gray-700"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            Aclaro que este testimonio refleja únicamente mi experiencia y percepción personal. No busco difamar a nadie ni hacer juicios definitivos; únicamente comparto lo que viví con fines preventivos, para que otras personas investiguen cuidadosamente antes de invertir su dinero en cualquier servicio financiero.
          </motion.p>
         
          <motion.p
            className="text-lg leading-relaxed mt-6 font-semibold text-red-600"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
          >
            No le deseo el mal a Augusto Grimaldo Velazquez o su estrategia tiburon de xperto trader, simplemente hago esta alerta para que investiguen y no se tropiecen con la misma piedra. 
          </motion.p>
        </Section>

        <Section id="evidencias" title="Evidencias de mi experiencia con Xperto Trader / Augusto Grimaldo Velázquez">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {images.map((src, index) => (
              <div
                key={index}
                className="relative overflow-hidden rounded-lg shadow-md group cursor-pointer bg-gray-200 flex items-center justify-center"
                onClick={() => openImageModal(src)}
              >
                <img
                  src={src}
                  alt={`Evidencia ${index + 1} del fraude de Augusto Grimaldo Velazquez y Xperto Trader`}
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                  loading="lazy" // Carga perezosa para mejorar rendimiento en móvil
                />
                <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="text-white text-center p-2 text-sm font-medium">
                    Imagen de referencia. Ver en grande
                  </p>
                </div>
              </div>
            ))}
          </div>
          <p className="text-center text-gray-600 mt-8 text-lg">
            Estas son las capturas y comprobantes de mi experiencia personal con Xperto Trader (Augusto Grimaldo Velázquez). Se presentan con fines informativos y preventivos, para que cada persona pueda sacar sus propias conclusiones.
          </p>
        </Section>

        <Section id="comentarios" title="Deja tu experiencia personal con Xperto Trader / Augusto Grimaldo Velázquez">
          <CommentForm onCommentAdded={handleCommentAdded} />
          <CommentList refreshTrigger={commentRefreshTrigger} />
        </Section>

        <Section id="contacto" title="📧  Contáctame por correo">
          <motion.p
            className="text-lg leading-relaxed mb-6 text-gray-700 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            Si tuviste una experiencia negativa con Augusto Grimaldo Velázquez (Xperto Trader), este espacio es para ti. Comparte tu testimonio de forma respetuosa para que más personas investiguen antes de tomar decisiones. O puedes enviarme un correo dando clic al botón de abajo
          </motion.p>
          <motion.div
            className="flex justify-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <a
              href="mailto:contacto@xperto-trader-alerta.com?subject=Denuncia%20Augusto%20Grimaldo%20Velazquez%20Xperto%20Trader"
              className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-8 rounded-full text-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 text-center"
            >
              Contáctame y comparte tu historia
            </a>
          </motion.div>
        </Section>
      </main>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeImageModal}
          >
            <motion.img
              src={selectedImage}
              alt="Imagen en grande"
              className="max-w-full max-h-full object-contain"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()} // Evita cerrar el modal al hacer clic en la imagen
            />
            <motion.button
              className="absolute top-4 right-4 text-white text-4xl font-bold"
              onClick={closeImageModal}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              &times;
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
};

export default App;