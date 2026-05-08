'use client';

import { motion } from 'framer-motion';
import ServiciosGrid from '../components/ServiciosGrid';

export default function ServiciosPage() {
  return (
    <div className="pt-16">
      {/* Hero de Servicios */}
      <section className="bg-gradient-to-br from-black via-gray-900 to-primary-900/30 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            className="text-5xl md:text-6xl font-bold text-white mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Nuestros <span className="text-primary-500">Servicios</span>
          </motion.h1>
          <motion.p
            className="text-xl text-gray-300 max-w-3xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Descubre nuestra amplia gama de servicios profesionales diseñados para resaltar tu mejor versión
          </motion.p>
        </div>
      </section>

      <ServiciosGrid />

      {/* Sección de beneficios */}
      <section className="bg-black py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { emoji: '✨', title: 'Productos Premium', desc: 'Utilizamos solo las mejores marcas' },
              { emoji: '🏆', title: 'Expertos Certificados', desc: 'Barberos con años de experiencia' },
              { emoji: '🎯', title: 'Atención Personalizada', desc: 'Cada cliente es único' },
              { emoji: '💯', title: 'Garantía de Calidad', desc: 'Tu satisfacción es nuestra prioridad' },
            ].map((item, index) => (
              <motion.div
                key={index}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="text-6xl mb-4">{item.emoji}</div>
                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-gray-400">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
