'use client';

import { motion } from 'framer-motion';
import { Clock, DollarSign } from 'lucide-react';
import { servicios } from '../data/servicios';
import Link from 'next/link';

export default function ServiciosGrid() {
  return (
    <section className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Nuestros <span className="text-primary-500">Servicios</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Servicios profesionales adaptados a tu estilo y personalidad
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicios.map((servicio, index) => (
            <motion.div
              key={servicio.id}
              className="bg-black/40 backdrop-blur-sm border border-primary-500/30 rounded-xl overflow-hidden group hover:border-primary-500 transition-all"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              {/* Imagen placeholder con gradiente */}
              <div className="relative h-48 bg-gradient-to-br from-primary-600 to-primary-800 overflow-hidden">
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-all" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-6xl">💈</span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-primary-500 transition-colors">
                  {servicio.nombre}
                </h3>
                <p className="text-gray-400 mb-4 line-clamp-2">
                  {servicio.descripcion}
                </p>

                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-1 text-primary-500">
                    <DollarSign className="w-5 h-5" />
                    <span className="text-2xl font-bold">{servicio.precio.toLocaleString('es-CL')}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-gray-400">
                    <Clock className="w-4 h-4" />
                    <span>{servicio.duracion} min</span>
                  </div>
                </div>

                <Link
                  href={`/reservas?servicio=${servicio.id}`}
                  className="block w-full bg-primary-500 text-white text-center py-3 rounded-lg hover:bg-primary-600 transition-colors"
                >
                  Reservar Ahora
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
