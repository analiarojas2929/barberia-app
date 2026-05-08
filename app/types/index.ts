export interface Servicio {
  id: string;
  nombre: string;
  descripcion: string;
  precio: number;
  duracion: number; // en minutos
  imagen: string;
}

export interface Barbero {
  id: string;
  nombre: string;
  especialidad: string;
  imagen: string;
  disponibilidad: string[];
}

export interface Reserva {
  id: string;
  clienteNombre: string;
  clienteEmail: string;
  clienteTelefono: string;
  servicioId: string;
  barberoId: string;
  fecha: Date;
  hora: string;
  estado: 'pendiente' | 'confirmada' | 'cancelada';
}

export interface HorarioDisponible {
  hora: string;
  disponible: boolean;
}
