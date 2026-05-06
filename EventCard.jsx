// components/Cards/EventCard.jsx

'use client';

import styles from './EventCard.module.css';

const estadoConfig = {
  proximo: { label: 'Próximo', color: 'proximo' },
  'en-curso': { label: 'En Curso', color: 'en-curso' },
  archivado: { label: 'Archivado', color: 'archivado' },
};

export default function EventCard({ event }) {
  const config = estadoConfig[event.estado];
  
  const fecha = new Date(event.fechaInicio);
  const fechaFormato = fecha.toLocaleDateString('es-AR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className={`${styles.card} ${styles[config.color]}`}>
      <div className={styles.header}>
        <h3 className={styles.titulo}>{event.titulo}</h3>
        <span className={`${styles.badge} ${styles[config.color]}`}>
          {config.label}
        </span>
      </div>

      <div className={styles.meta}>
        <p><strong>📅 {fechaFormato}</strong></p>
        {event.hora && <p>🕐 {event.hora}</p>}
        <p>📍 {event.modalidad}</p>
        {event.facilitador && <p>👨‍🏫 {event.facilitador}</p>}
      </div>

      <p className={styles.descripcion}>{event.descripcion}</p>

      <div className={styles.footer}>
        <div className={styles.info}>
          {event.duracion && <span>⏱️ {event.duracion}</span>}
          {event.cupos && <span>👥 {event.cupos} cupos</span>}
          {event.precio && <span>💰 {event.precio}</span>}
        </div>

        <a
          href={`mailto:${event.inscripcion}`}
          className={styles.button}
        >
          Inscribirse
        </a>
      </div>

      {event.tags && event.tags.length > 0 && (
        <div className={styles.tags}>
          {event.tags.map((tag, idx) => (
            <span key={idx} className={styles.tag}>
              {tag}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
