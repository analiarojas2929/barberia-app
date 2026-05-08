'use client';

import { useState, Suspense } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, User, Mail, Phone, Check } from 'lucide-react';
import { servicios, barberos, horariosDisponibles } from '../data/servicios';
import { format, addDays } from 'date-fns';
import { es } from 'date-fns/locale';

function ReservasContent() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    servicio: '',
    barbero: '',
    fecha: '',
    hora: '',
    nombre: '',
    email: '',
    telefono: '',
  });

  // Generar próximos 14 días
  const proximasFechas = Array.from({ length: 14 }, (_, i) => {
    const date = addDays(new Date(), i);
    return {
      value: format(date, 'yyyy-MM-dd'),
      label: format(date, "EEEE d 'de' MMMM", { locale: es }),
    };
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aquí iría la lógica para enviar la reserva
    console.log('Reserva enviada:', formData);
    setStep(5); // Paso de confirmación
  };

  const servicioSeleccionado = servicios.find(s => s.id === formData.servicio);
  const barberoSeleccionado = barberos.find(b => b.id === formData.barbero);

  return (
    <div className="pt-16 min-h-screen bg-gradient-to-br from-black via-gray-900 to-primary-900/30">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-5xl font-bold text-white mb-4">
            Reserva tu <span className="text-primary-500">Cita</span>
          </h1>
          <p className="text-xl text-gray-300">
            Completa el formulario y asegura tu espacio
          </p>
        </motion.div>

        {/* Indicador de pasos */}
        <div className="flex justify-between mb-12">
          {[1, 2, 3, 4].map((s) => (
            <div key={s} className="flex items-center flex-1">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  step >= s ? 'bg-primary-500 text-white' : 'bg-gray-700 text-gray-400'
                } transition-all`}
              >
                {step > s ? <Check className="w-5 h-5" /> : s}
              </div>
              {s < 4 && (
                <div
                  className={`h-1 flex-1 mx-2 ${
                    step > s ? 'bg-primary-500' : 'bg-gray-700'
                  } transition-all`}
                />
              )}
            </div>
          ))}
        </div>

        {step !== 5 ? (
          <motion.div
            className="bg-black/40 backdrop-blur-sm border border-primary-500/30 rounded-xl p-8"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <form onSubmit={handleSubmit}>
              {/* Paso 1: Seleccionar Servicio */}
              {step === 1 && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-white mb-6">Selecciona un Servicio</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {servicios.map((servicio) => (
                      <motion.div
                        key={servicio.id}
                        className={`border-2 rounded-xl p-4 cursor-pointer transition-all ${
                          formData.servicio === servicio.id
                            ? 'border-primary-500 bg-primary-500/10'
                            : 'border-gray-700 hover:border-primary-500/50'
                        }`}
                        onClick={() => setFormData({ ...formData, servicio: servicio.id })}
                        whileHover={{ scale: 1.02 }}
                      >
                        <h3 className="text-lg font-bold text-white mb-2">{servicio.nombre}</h3>
                        <p className="text-gray-400 text-sm mb-3">{servicio.descripcion}</p>
                        <div className="flex justify-between items-center">
                          <span className="text-primary-500 font-bold">${servicio.precio.toLocaleString('es-CL')}</span>
                          <span className="text-gray-400 text-sm flex items-center">
                            <Clock className="w-4 h-4 mr-1" />
                            {servicio.duracion} min
                          </span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    disabled={!formData.servicio}
                    className="w-full bg-primary-500 text-white py-3 rounded-lg font-semibold hover:bg-primary-600 transition-colors disabled:bg-gray-700 disabled:cursor-not-allowed"
                  >
                    Continuar
                  </button>
                </div>
              )}

              {/* Paso 2: Seleccionar Barbero */}
              {step === 2 && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-white mb-6">Selecciona un Barbero</h2>
                  <div className="grid grid-cols-1 gap-4">
                    {barberos.map((barbero) => (
                      <motion.div
                        key={barbero.id}
                        className={`border-2 rounded-xl p-4 cursor-pointer transition-all ${
                          formData.barbero === barbero.id
                            ? 'border-primary-500 bg-primary-500/10'
                            : 'border-gray-700 hover:border-primary-500/50'
                        }`}
                        onClick={() => setFormData({ ...formData, barbero: barbero.id })}
                        whileHover={{ scale: 1.02 }}
                      >
                        <div className="flex items-center space-x-4">
                          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-3xl">
                            💈
                          </div>
                          <div className="flex-1">
                            <h3 className="text-lg font-bold text-white">{barbero.nombre}</h3>
                            <p className="text-gray-400 text-sm">{barbero.especialidad}</p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                  <div className="flex space-x-4">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="flex-1 border-2 border-primary-500 text-white py-3 rounded-lg font-semibold hover:bg-primary-500/10 transition-colors"
                    >
                      Atrás
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      disabled={!formData.barbero}
                      className="flex-1 bg-primary-500 text-white py-3 rounded-lg font-semibold hover:bg-primary-600 transition-colors disabled:bg-gray-700 disabled:cursor-not-allowed"
                    >
                      Continuar
                    </button>
                  </div>
                </div>
              )}

              {/* Paso 3: Fecha y Hora */}
              {step === 3 && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-white mb-6">Fecha y Hora</h2>
                  
                  <div>
                    <label className="block text-white mb-2 flex items-center">
                      <Calendar className="w-5 h-5 mr-2 text-primary-500" />
                      Selecciona una fecha
                    </label>
                    <select
                      value={formData.fecha}
                      onChange={(e) => setFormData({ ...formData, fecha: e.target.value })}
                      className="w-full bg-gray-800 text-white border border-gray-700 rounded-lg px-4 py-3 focus:border-primary-500 focus:outline-none"
                    >
                      <option value="">Elige una fecha</option>
                      {proximasFechas.map((fecha) => (
                        <option key={fecha.value} value={fecha.value}>
                          {fecha.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {formData.fecha && (
                    <div>
                      <label className="block text-white mb-2 flex items-center">
                        <Clock className="w-5 h-5 mr-2 text-primary-500" />
                        Selecciona una hora
                      </label>
                      <div className="grid grid-cols-4 gap-2">
                        {horariosDisponibles.map((hora) => (
                          <button
                            key={hora}
                            type="button"
                            onClick={() => setFormData({ ...formData, hora })}
                            className={`py-2 rounded-lg font-semibold transition-all ${
                              formData.hora === hora
                                ? 'bg-primary-500 text-white'
                                : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                            }`}
                          >
                            {hora}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex space-x-4">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="flex-1 border-2 border-primary-500 text-white py-3 rounded-lg font-semibold hover:bg-primary-500/10 transition-colors"
                    >
                      Atrás
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep(4)}
                      disabled={!formData.fecha || !formData.hora}
                      className="flex-1 bg-primary-500 text-white py-3 rounded-lg font-semibold hover:bg-primary-600 transition-colors disabled:bg-gray-700 disabled:cursor-not-allowed"
                    >
                      Continuar
                    </button>
                  </div>
                </div>
              )}

              {/* Paso 4: Datos Personales */}
              {step === 4 && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-white mb-6">Tus Datos</h2>
                  
                  <div>
                    <label className="block text-white mb-2 flex items-center">
                      <User className="w-5 h-5 mr-2 text-primary-500" />
                      Nombre completo
                    </label>
                    <input
                      type="text"
                      value={formData.nombre}
                      onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                      className="w-full bg-gray-800 text-white border border-gray-700 rounded-lg px-4 py-3 focus:border-primary-500 focus:outline-none"
                      placeholder="Tu nombre"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-white mb-2 flex items-center">
                      <Mail className="w-5 h-5 mr-2 text-primary-500" />
                      Email
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-gray-800 text-white border border-gray-700 rounded-lg px-4 py-3 focus:border-primary-500 focus:outline-none"
                      placeholder="tu@email.com"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-white mb-2 flex items-center">
                      <Phone className="w-5 h-5 mr-2 text-primary-500" />
                      Teléfono
                    </label>
                    <input
                      type="tel"
                      value={formData.telefono}
                      onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                      className="w-full bg-gray-800 text-white border border-gray-700 rounded-lg px-4 py-3 focus:border-primary-500 focus:outline-none"
                      placeholder="+56 9 1234 5678"
                      required
                    />
                  </div>

                  {/* Resumen */}
                  <div className="bg-primary-500/10 border border-primary-500/30 rounded-lg p-4 mt-6">
                    <h3 className="text-white font-bold mb-3">Resumen de tu reserva:</h3>
                    <div className="space-y-2 text-gray-300">
                      <p>• Servicio: {servicioSeleccionado?.nombre} (${servicioSeleccionado?.precio.toLocaleString('es-CL')})</p>
                      <p>• Barbero: {barberoSeleccionado?.nombre}</p>
                      <p>• Fecha: {proximasFechas.find(f => f.value === formData.fecha)?.label}</p>
                      <p>• Hora: {formData.hora}</p>
                    </div>
                  </div>

                  <div className="flex space-x-4">
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="flex-1 border-2 border-primary-500 text-white py-3 rounded-lg font-semibold hover:bg-primary-500/10 transition-colors"
                    >
                      Atrás
                    </button>
                    <button
                      type="submit"
                      disabled={!formData.nombre || !formData.email || !formData.telefono}
                      className="flex-1 bg-primary-500 text-white py-3 rounded-lg font-semibold hover:bg-primary-600 transition-colors disabled:bg-gray-700 disabled:cursor-not-allowed"
                    >
                      Confirmar Reserva
                    </button>
                  </div>
                </div>
              )}
            </form>
          </motion.div>
        ) : (
          /* Confirmación */
          <motion.div
            className="text-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <div className="bg-black/40 backdrop-blur-sm border border-primary-500/30 rounded-xl p-12">
              <motion.div
                className="w-20 h-20 bg-primary-500 rounded-full flex items-center justify-center mx-auto mb-6"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring' }}
              >
                <Check className="w-12 h-12 text-white" />
              </motion.div>
              <h2 className="text-3xl font-bold text-white mb-4">¡Reserva Confirmada!</h2>
              <p className="text-gray-300 mb-8">
                Hemos enviado un email de confirmación a <span className="text-primary-500">{formData.email}</span>
              </p>
              <div className="bg-primary-500/10 border border-primary-500/30 rounded-lg p-6 mb-8">
                <h3 className="text-white font-bold mb-4">Detalles de tu cita:</h3>
                <div className="space-y-2 text-gray-300">
                  <p>• {servicioSeleccionado?.nombre} - ${servicioSeleccionado?.precio.toLocaleString('es-CL')}</p>
                  <p>• Con {barberoSeleccionado?.nombre}</p>
                  <p>• {proximasFechas.find(f => f.value === formData.fecha)?.label}</p>
                  <p>• A las {formData.hora}</p>
                </div>
              </div>
              <a
                href="/"
                className="inline-block bg-primary-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-600 transition-colors"
              >
                Volver al Inicio
              </a>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

export default function ReservasPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="text-white">Cargando...</div></div>}>
      <ReservasContent />
    </Suspense>
  );
}
