'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Calendar, Star, Clock, Sparkles, Scissors } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Imagen de fondo con overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-black/95 via-black/80 to-primary-900/85 z-10" />
        <div 
          className="w-full h-full bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=2070)',
            filter: 'grayscale(40%)'
          }}
        />
      </div>

      {/* Elementos decorativos animados */}
      <div className="absolute inset-0 z-10 opacity-20">
        <motion.div 
          className="absolute top-20 left-10 w-72 h-72 bg-primary-500 rounded-full filter blur-3xl"
          animate={{ 
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{ duration: 4, repeat: Infinity }}
        />
        <motion.div 
          className="absolute bottom-20 right-10 w-96 h-96 bg-orange-600 rounded-full filter blur-3xl"
          animate={{ 
            scale: [1.3, 1, 1.3],
            opacity: [0.6, 0.3, 0.6]
          }}
          transition={{ duration: 5, repeat: Infinity }}
        />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="mb-6"
          >
            <Scissors className="w-20 h-20 text-primary-500 mx-auto" />
          </motion.div>
          
          <motion.h1
            className="text-6xl md:text-8xl font-black text-white mb-6"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            BARBERÍA
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 via-orange-500 to-primary-600">
              PROFESIONAL
            </span>
          </motion.h1>

          <motion.p
            className="text-xl md:text-3xl text-gray-200 mb-12 max-w-3xl mx-auto font-light"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            Donde el estilo se encuentra con la tradición 💈
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
          >
            <Link
              href="/reservas"
              className="group relative bg-primary-500 hover:bg-primary-600 text-white px-10 py-5 rounded-full text-lg font-bold transition-all transform hover:scale-110 shadow-2xl hover:shadow-primary-500/50 overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                Reservar Cita Ahora
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-orange-600 to-primary-700 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
            </Link>
            
            <Link
              href="/servicios"
              className="border-3 border-primary-500 text-white hover:bg-primary-500/20 backdrop-blur-sm px-10 py-5 rounded-full text-lg font-bold transition-all transform hover:scale-110 flex items-center gap-2"
            >
              <Star className="w-5 h-5" />
              Nuestros Servicios
            </Link>
          </motion.div>

          {/* Features mejorados */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.8 }}
          >
            {[
              { icon: Sparkles, title: 'Estilo Único', desc: 'Cortes personalizados · Últimas tendencias' },
              { icon: Clock, title: 'Disponibilidad Total', desc: 'Lun-Sáb 9:00-20:00 · Dom 10:00-14:00' },
              { icon: Calendar, title: 'Reserva Fácil', desc: 'Sistema online 24/7 · Confirmación instantánea' },
            ].map((feature, index) => (
              <motion.div
                key={index}
                className="group relative"
                whileHover={{ scale: 1.05, y: -5 }}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 + index * 0.15 }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary-500/20 to-orange-600/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all" />
                <div className="relative bg-black/60 backdrop-blur-md border-2 border-primary-500/40 group-hover:border-primary-500 rounded-2xl p-8 transition-all">
                  <feature.icon className="w-14 h-14 text-primary-500 group-hover:text-primary-400 mx-auto mb-4 transition-colors" />
                  <h3 className="text-2xl font-bold text-white mb-3">{feature.title}</h3>
                  <p className="text-gray-300 leading-relaxed">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator mejorado */}
      <motion.div
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-30"
        animate={{ y: [0, 15, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="flex flex-col items-center gap-2">
          <div className="w-6 h-10 border-2 border-primary-500 rounded-full flex justify-center p-1">
            <motion.div 
              className="w-1.5 h-3 bg-primary-500 rounded-full"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
          <span className="text-primary-500 text-sm font-semibold">Scroll</span>
        </div>
      </motion.div>
    </section>
  );
}
