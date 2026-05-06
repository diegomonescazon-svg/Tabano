// components/Cards/PatronCard.jsx

import styles from './PatronCard.module.css';

export default function PatronCard({ patrono }) {
  return (
    <div className={styles.card}>
      <div className={styles.simbolo}>{patrono.simbolo}</div>
      
      <h3 className={styles.nombre}>{patrono.nombre}</h3>
      <p className={styles.advocacion}>{patrono.advocacion}</p>

      <p className={styles.biografia}>{patrono.biografia}</p>

      {patrono.razonesPatronazgo && (
        <div className={styles.razones}>
          <p className={styles.heading}>Por qué es nuestro patrono:</p>
          <ul>
            {patrono.razonesPatronazgo.map((razon, idx) => (
              <li key={idx}>{razon}</li>
            ))}
          </ul>
        </div>
      )}

      {patrono.festividadDia && (
        <p className={styles.festividad}>
          Festividad: {patrono.festividadDia} de {patrono.festividadMes}
        </p>
      )}
    </div>
  );
}
