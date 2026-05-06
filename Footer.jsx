// components/Footer/Footer.jsx

'use client';

import { useState } from 'react';
import styles from './Footer.module.css';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      console.log('Newsletter signup:', email);
      setSubmitted(true);
      setTimeout(() => {
        setEmail('');
        setSubmitted(false);
      }, 3000);
    }
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        {/* COLUMNA 1: CONTACTO */}
        <div className={styles.column}>
          <h4>CONTACTO</h4>
          <p>
            <strong>Asociación Civil Tábano</strong><br />
            Cultura y Vida Cristiana<br /><br />
            General Pacheco, Buenos Aires, Argentina<br />
            <a href="mailto:info@tabanocultura.org">info@tabanocultura.org</a>
          </p>
        </div>

        {/* COLUMNA 2: ENLACES */}
        <div className={styles.column}>
          <h4>ENLACES RÁPIDOS</h4>
          <nav className={styles.links}>
            <a href="#nosotros">Nosotros</a>
            <a href="#mision">Misión</a>
            <a href="#equipo">Equipo</a>
            <a href="#eventos">Eventos</a>
            <a href="#artes-liberales">Artes Liberales</a>
            <a href="#recursos">Recursos</a>
          </nav>
        </div>

        {/* COLUMNA 3: NEWSLETTER */}
        <div className={styles.column}>
          <h4>SÍGUENOS</h4>
          <div className={styles.socials}>
            <a 
              href="https://instagram.com/tabano.cultura" 
              target="_blank" 
              rel="noopener noreferrer"
              className={styles.socialLink}
            >
              Instagram
            </a>
            <a 
              href="https://facebook.com/tabano.cultura" 
              target="_blank" 
              rel="noopener noreferrer"
              className={styles.socialLink}
            >
              Facebook
            </a>
          </div>

          <form onSubmit={handleSubmit} className={styles.newsletter}>
            <label htmlFor="newsletter-email">Newsletter:</label>
            <input
              type="email"
              id="newsletter-email"
              placeholder="tu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit">
              {submitted ? '✓ Suscrito' : 'Suscribirse'}
            </button>
          </form>
        </div>
      </div>

      {/* LÍNEA DE PIE */}
      <div className={styles.line}>
        <p>
          © 2025 Asociación Civil Tábano · Cultura y Vida Cristiana<br />
          <a href="#">Privacidad</a> | <a href="#">Términos</a> | <a href="#">Aviso Legal</a>
        </p>
      </div>
    </footer>
  );
}
