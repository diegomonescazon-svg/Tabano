// components/Header/Header.jsx

'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from './Header.module.css';

const navItems = [
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Misión', href: '#mision' },
  { label: 'Fundamentos', href: '#fundamentos' },
  { label: 'Equipo', href: '#equipo' },
  { label: 'Patronos', href: '#patronos' },
  { label: 'Eventos', href: '#eventos' },
  { label: 'Artes Liberales', href: '#artes-liberales' },
  { label: 'Recursos', href: '#recursos' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Detectar sección activa
      const sections = navItems.map(item => item.href.substring(1));
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}>
      <div className={styles.container}>
        {/* LOGO */}
        <Link href="#" className={styles.logo}>
          <span className={styles.logoText}>TÁBANO</span>
        </Link>

        {/* NAVEGACIÓN */}
        <nav className={styles.nav}>
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`${styles.navItem} ${
                activeSection === item.href.substring(1) ? styles.active : ''
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
