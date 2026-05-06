// components/Cards/TeamCard.jsx

'use client';

import { useState } from 'react';
import styles from './TeamCard.module.css';

const colorMap = {
  rojo: 'hsl(346, 73%, 44%)',
  oro: 'hsl(39, 54%, 52%)',
  azul: 'hsl(221, 37%, 31%)',
  verde: 'hsl(120, 39%, 33%)',
};

export default function TeamCard({ member }) {
  const [isHovered, setIsHovered] = useState(false);

  const avatarColor = colorMap[member.color] || colorMap.rojo;

  return (
    <div
      className={`${styles.card} ${isHovered ? styles.hovered : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* AVATAR */}
      <div className={styles.avatar} style={{ backgroundColor: avatarColor }}>
        {member.avatar}
      </div>

      {/* CONTENIDO */}
      <div className={styles.content}>
        <h3 className={styles.nombre}>{member.nombre}</h3>
        <p className={styles.cargo}>{member.cargo}</p>
        
        <p className={styles.bio}>{member.bio}</p>

        {member.email && (
          <p className={styles.email}>
            <a href={`mailto:${member.email}`}>{member.email}</a>
          </p>
        )}

        {member.especialidad && (
          <p className={styles.especialidad}>
            <strong>{member.especialidad}</strong>
          </p>
        )}
      </div>

      {/* DIVIDER */}
      <div className={styles.divider}></div>
    </div>
  );
}
