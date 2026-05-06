/**
 * EQUIPO DE TÁBANO
 * 
 * Edita aquí los datos del equipo. Cuando cambies estos valores,
 * el sitio se actualiza automáticamente.
 * 
 * INSTRUCCIONES:
 * - Agrupa cada persona con { }
 * - Respeta las comillas y comas
 * - Para fotos, sube la imagen a /public/images/team/ y escribe el nombre del archivo
 * - Los colores de avatar pueden ser: 'rojo', 'oro', 'azul', 'verde'
 */

export const teamMembers = [
  {
    id: 1,
    nombre: "Dr. Ricardo Martínez",
    cargo: "Presidente",
    especialidad: "Filosofía Medieval",
    bio: "Doctor en Filosofía por la Universidad Católica Argentina. Especialista en filosofía medieval y educación clásica. Lidera la visión académica de Tábano.",
    email: "ricardo@tabanocultura.org",
    avatar: "RM",
    color: "rojo",
    // foto: "ricardo-martinez.jpg" // DESCOMENTAR cuando tengas la foto
  },
  {
    id: 2,
    nombre: "Dra. Clara Fernández",
    cargo: "Directora Académica",
    especialidad: "Artes Liberales",
    bio: "Licenciada en Letras Clásicas. Docente universitaria con 15 años de experiencia en formación humanista. Especialista en artes liberales y retórica clásica.",
    email: "clara@tabanocultura.org",
    avatar: "CF",
    color: "oro",
    // foto: "clara-fernandez.jpg"
  },
  {
    id: 3,
    nombre: "P. Juan López, SJ",
    cargo: "Asesor Espiritual",
    especialidad: "Teología Moral",
    bio: "Jesuita, especialista en teología moral y educación católica. Asesor pastoral y espiritual de Tábano. Coordinador del ciclo de conferencias.",
    email: "juan@tabanocultura.org",
    avatar: "JL",
    color: "azul",
    // foto: "juan-lopez.jpg"
  },
  {
    id: 4,
    nombre: "Lic. Gabriela Rossi",
    cargo: "Coordinadora de Eventos",
    especialidad: "Organización y Pedagogía",
    bio: "Coordinadora de actividades, conferencias y viajes formativos. Responsable de la calidad en la ejecución de programas y la atención a participantes.",
    email: "gabriela@tabanocultura.org",
    avatar: "GR",
    color: "verde",
    // foto: "gabriela-rossi.jpg"
  },
];

/**
 * INSTRUCCIONES PARA AGREGAR NUEVOS MIEMBROS:
 * 
 * 1. Copia esta estructura:
 * {
 *   id: (número siguiente),
 *   nombre: "Nombre Completo",
 *   cargo: "Tu cargo aquí",
 *   especialidad: "Tu especialidad",
 *   bio: "Tu biografía breve",
 *   email: "email@tabanocultura.org",
 *   avatar: "Iniciales",
 *   color: "rojo|oro|azul|verde",
 * }
 * 
 * 2. Agrégalo a la array arriba
 * 
 * 3. Cuando tengas fotos, sube a /public/images/team/
 *    y descomenta la línea "foto:"
 */
