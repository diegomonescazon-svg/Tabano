/**
 * EVENTOS DE TÁBANO
 * 
 * ESTADOS:
 * - "proximo": Evento que aún no ha comenzado
 * - "en-curso": Evento que está ocurriendo
 * - "archivado": Evento pasado (se muestra como referencia)
 */

export const events = [
  {
    id: 1,
    titulo: "Curso de Retórica Clásica 2025",
    estado: "proximo",
    fechaInicio: "2025-03-12",
    fechaFin: "2025-05-07",
    hora: "19:00 - 21:00",
    modalidad: "Presencial",
    lugar: "General Pacheco, Buenos Aires",
    localizacion: "Salón de actos",
    facilitador: "Dra. Clara Fernández",
    descripcion: "La retórica clásica no es el arte de persuadir a cualquier costo. Es el arte de pensar bien y comunicar esa verdad con belleza y justicia. En este curso exploraremos los fundamentos de la retórica desde la antigüedad hasta el Renacimiento, aprendiendo técnicas que fortalecerán tu escritura y tu oratoria.",
    duracion: "8 semanas",
    cupos: 20,
    precio: "ARS 3.000 / USD 150",
    inscripcion: "info@tabanocultura.org",
    tags: ["Retórica", "Artes Liberales", "Escritura"]
  },
  {
    id: 2,
    titulo: "Ciclo de Conferencias: Filosofía y Fe",
    estado: "proximo",
    fechaInicio: "2025-04-05",
    hora: "18:00 - 19:30",
    modalidad: "Presencial",
    lugar: "General Pacheco, Buenos Aires",
    localizacion: "Auditorio Principal",
    facilitador: "Varios conferencistas",
    descripcion: "Encuentros quincenales donde exploramos el diálogo entre la razón filosófica y la verdad revelada. Dirigido a profesionales, educadores y estudiantes interesados en profundizar la fe a través del pensamiento riguroso.",
    duracion: "Ciclo de 4 conferencias",
    cupos: null,
    precio: "Entrada libre",
    inscripcion: "contacto@tabanocultura.org",
    tags: ["Filosofía", "Teología", "Conferencia"]
  },
  {
    id: 3,
    titulo: "Diplomado: Artes Liberales en Educación",
    estado: "proximo",
    fechaInicio: "2025-06-01",
    modalidad: "Híbrida",
    lugar: "General Pacheco y Online",
    facilitador: "Dr. Ricardo Martínez y equipo",
    descripcion: "Formación integral en los fundamentos de las artes liberales aplicados a la educación contemporánea. Programa de 6 meses con mentorías, seminarios y trabajo de campo.",
    duracion: "6 meses",
    cupos: 30,
    precio: "Consultar",
    inscripcion: "diplomaturas@tabanocultura.org",
    tags: ["Educación", "Diplomado", "Artes Liberales"]
  },
  {
    id: 4,
    titulo: "Viaje Formativo: Claustros Medievales de España",
    estado: "archivado",
    fechaInicio: "2024-09-15",
    fechaFin: "2024-09-22",
    modalidad: "Presencial",
    lugar: "Castilla y León, España",
    facilitador: "Dra. Clara Fernández",
    descripcion: "Peregrinación educativa por monasterios medievales y catedrales góticas. Experiencia inmersiva en los orígenes de la educación occidental.",
    duracion: "8 días",
    cupos: 25,
    tags: ["Viaje", "Historia", "Educación"]
  }
];

/**
 * INSTRUCCIONES PARA AGREGAR EVENTOS:
 * 
 * 1. Copia esta estructura:
 * {
 *   id: (número siguiente),
 *   titulo: "Nombre del evento",
 *   estado: "proximo|en-curso|archivado",
 *   fechaInicio: "YYYY-MM-DD",
 *   fechaFin: "YYYY-MM-DD" (opcional, solo si el evento dura varios días),
 *   hora: "HH:MM - HH:MM" (opcional),
 *   modalidad: "Presencial|Online|Híbrida",
 *   lugar: "Ciudad o plataforma",
 *   facilitador: "Nombre de quien facilita",
 *   descripcion: "Descripción detallada",
 *   duracion: "X semanas|X meses|X días",
 *   cupos: 20 (número) o null (si no hay límite),
 *   precio: "Monto|Entrada libre|Consultar",
 *   inscripcion: "email@tabanocultura.org",
 *   tags: ["Tag1", "Tag2", "Tag3"]
 * }
 * 
 * 2. Agrégalo a la array arriba
 * 3. Cambiaré el estado a "archivado" cuando el evento termine
 * 4. Puedes cambiar "proximo" a "en-curso" cuando comience
 */
