'use client';

import { motion } from 'framer-motion';
import { Star, Award, Users, TrendingUp, Shield, Sparkles } from 'lucide-react';
import Hero from './components/Hero';
import ServiciosGrid from './components/ServiciosGrid';
import Galeria from './components/Galeria';
import Link from 'next/link';

export default function Home() {
  const stats = [
    { icon: Users, value: '5000+', label: 'Clientes Satisfechos' },
    { icon: Award, value: '15+', label: 'Años de Experiencia' },
    { icon: Star, value: '4.9', label: 'Valoración Google' },
  ];

  const features = [
    {
      icon: Sparkles,
      title: 'Estilo Único',
      description: 'Cada corte es personalizado según tu personalidad y est ilo de vida'
    },
    {
      icon: Shield,
      title: 'Profesionales Certificados',
      description: 'Barberos expertos con años de experiencia y formación continua'
    },
    {
      icon: TrendingUp,
      title: 'Últimas Tendencias',
      description: 'Siempre al día con las tendencias internacionales de barbería'
    }
  ];

  const testimonials = [
    {
      name: 'Carlos Martínez',
      rating: 5,
      comment: 'Increíble servicio. El mejor corte que he tenido. Ambiente profesional y moderno.',
      avatar: '👨‍💼',
      role: 'Ejecutivo'
    },
    {
      name: 'Luis Hernández',
      rating: 5,
      comment: 'La reserva online es súper fácil. Siempre puntuales y atentos. 100% recomendado.',
      avatar: '🧔',
      role: 'Emprendedor'
    },
    {
      name: 'Miguel Sánchez',
      rating: 5,
      comment: 'Atención al detalle impresionante. Ya soy cliente habitual desde hace 2 años.',
      avatar: '👨',
      role: 'Diseñador'
    }
  ];

  return (
    <div className="min-h-screen">
      <Hero />

      {/*Stats & Features Section */}
      <section className="py-20 bg-gradient-to-b from-gray-900 to-black relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNiIgc3Ryb2tlPSIjZjk3MzE2IiBzdHJva2Utb3BhY2l0eT0iLjA1IiBzdHJva2Utd2lkdGg9IjIiLz48L2c+PC9zdmc+')] opacity-10" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-4">
              ¿Por Qué <span className="text-primary-500">Elegirnos?</span>
            </h2>
            <p className="text-xl text-gray-400">Excelencia en cada detalle</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="relative group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ y: -10 }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary-500/20 to-orange-600/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all" />
                <div className="relative bg-gray-800/50 backdrop-blur-sm p-8 rounded-2xl border border-primary-500/30 group-hover:border-primary-500 transition-all">
                  <feature.icon className="w-14 h-14 text-primary-500 mb-4" />
                  <h3 className="text-2xl font-bold text-white mb-3">{feature.title}</h3>
                  <p className="text-gray-400">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="relative overflow-hidden group"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary-500 to-orange-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative text-center p-10 bg-black/80 backdrop-blur-sm rounded-2xl border-2 border-primary-500/40 group-hover:border-primary-500 transition-all">
                  <stat.icon className="w-16 h-16 text-primary-500 group-hover:text-white mx-auto mb-4 transition-colors" />
                  <h3 className="text-5xl font-black text-white mb-2 group-hover:scale-110 transition-transform inline-block">
                    {stat.value}
                  </h3>
                  <p className="text-gray-300 group-hover:text-white text-lg font-semibold transition-colors">
                    {stat.label}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <ServiciosGrid />
      <Galeria />

      {/* Testimonials */}
      <section className="py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Lo Que Dicen <span className="text-primary-500">Nuestros Clientes</span>
            </h2>
            <p className="text-xl text-gray-400">Experiencias reales, resultados extraordinarios</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                className="bg-gray-800/50 backdrop-blur-sm p-8 rounded-xl border border-primary-500/20 hover:border-primary-500/50 transition-all"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                whileHover={{ y: -10 }}
              >
                <div className="flex items-center mb-4">
                  <span className="text-5xl mr-4">{testimonial.avatar}</span>
                  <div>
                    <h4 className="text-white font-bold text-lg">{testimonial.name}</h4>
                    <p className="text-gray-400 text-sm">{testimonial.role}</p>
                    <div className="flex gap-1 mt-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-primary-500 text-primary-500" />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-300 italic leading-relaxed">&quot;{testimonial.comment}&quot;</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-primary-900/95 via-black/90 to-orange-900/95 z-10" />
          <div 
            className="w-full h-full bg-cover bg-center"
            style={{
              backgroundImage: 'url(https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=2070)',
              filter: 'grayscale(50%)'
            }}
          />
        </div>

        <div className="absolute inset-0 z-10">
          <motion.div
            className="absolute top-10 right-10 text-9xl opacity-10"
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          >
            ✂️
          </motion.div>
          <motion.div
            className="absolute bottom-10 left-10 text-9xl opacity-10"
            animate={{ rotate: -360 }}
            transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          >
            💈
          </motion.div>
        </div>

        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight">
              ¿Listo Para Tu
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-300 to-orange-400">
                Transformación?
              </span>
            </h2>
            
            <p className="text-2xl text-white/90 mb-10 max-w-3xl mx-auto font-light">
              Únete a miles de clientes satisfechos. Tu mejor versión te espera.
            </p>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                href="/reservas"
                className="inline-flex items-center gap-3 bg-white text-gray-900 px-12 py-6 rounded-full text-xl font-black hover:bg-gray-100 transition-all shadow-2xl hover:shadow-white/20"
              >
                📅 Reservar Ahora
              </Link>
            </motion.div>

            <p className="mt-6 text-white/70 text-lg">
              ⚡ Disponibilidad inmediata • 📱 Confirmación instantánea • 🌟 Sin cargos extra
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
