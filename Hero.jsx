// components/Hero/Hero.jsx

'use client';

import { useEffect, useState } from 'react';
import styles from './Hero.module.css';

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <section className={`${styles.hero} ${isLoaded ? styles.loaded : ''}`}>
      <div className={styles.overlay}></div>
      
      <div className={styles.content}>
        <h1 className={styles.title}>TÁBANO</h1>
        <h2 className={styles.subtitle}>Cultura y Vida Cristiana</h2>
        <p className={styles.description}>
          Somos un grupo de amigos, profesores y profesionales reunidos 
          por el amor a la tradición occidental, clásica y cristiana.
        </p>

        <div className={styles.cta}>
          <a href="#nosotros" className={styles.button}>
            Descubre nuestra misión
          </a>
        </div>
      </div>

      <div className={styles.scrollIndicator}>
        <span></span>
      </div>
    </section>
  );
}
