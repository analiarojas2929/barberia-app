import { Servicio, Barbero } from '../types';

export const servicios: Servicio[] = [
  {
    id: '1',
    nombre: 'Corte Clásico',
    descripcion: 'Corte tradicional con tijeras y máquina, incluye lavado y peinado',
    precio: 13500,
    duracion: 30,
    imagen: '/images/corte-clasico.jpg',
  },
  {
    id: '2',
    nombre: 'Corte y Barba',
    descripcion: 'Corte de cabello y arreglo de barba con perfilado',
    precio: 22500,
    duracion: 45,
    imagen: '/images/corte-barba.jpg',
  },
  {
    id: '3',
    nombre: 'Afeitado Clásico',
    descripcion: 'Afeitado tradicional con navaja, toalla caliente y productos premium',
    precio: 18000,
    duracion: 30,
    imagen: '/images/afeitado.jpg',
  },
  {
    id: '4',
    nombre: 'Corte Premium',
    descripcion: 'Corte de tendencia, lavado, masaje capilar y styling',
    precio: 27000,
    duracion: 60,
    imagen: '/images/corte-premium.jpg',
  },
  {
    id: '5',
    nombre: 'Diseño de Barba',
    descripcion: 'Perfilado y diseño de barba con acabado profesional',
    precio: 16200,
    duracion: 30,
    imagen: '/images/diseno-barba.jpg',
  },
  {
    id: '6',
    nombre: 'Corte Niños',
    descripcion: 'Corte especial para niños hasta 12 años',
    precio: 10800,
    duracion: 25,
    imagen: '/images/corte-ninos.jpg',
  },
];

export const barberos: Barbero[] = [
  {
    id: '1',
    nombre: 'Carlos Martínez',
    especialidad: 'Cortes clásicos y barba',
    imagen: '/images/barbero1.jpg',
    disponibilidad: ['lunes', 'martes', 'miércoles', 'jueves', 'viernes'],
  },
  {
    id: '2',
    nombre: 'Miguel Rodríguez',
    especialidad: 'Estilos modernos',
    imagen: '/images/barbero2.jpg',
    disponibilidad: ['martes', 'miércoles', 'jueves', 'viernes', 'sábado'],
  },
  {
    id: '3',
    nombre: 'Antonio López',
    especialidad: 'Afeitado tradicional',
    imagen: '/images/barbero3.jpg',
    disponibilidad: ['lunes', 'miércoles', 'viernes', 'sábado'],
  },
];

export const horariosDisponibles = [
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '12:00', '12:30', '14:00', '14:30', '15:00', '15:30',
  '16:00', '16:30', '17:00', '17:30', '18:00', '18:30',
  '19:00', '19:30',
];
