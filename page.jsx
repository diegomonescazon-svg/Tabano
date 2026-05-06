// app/page.jsx

'use client';

import Header from '@/components/Header/Header';
import Hero from '@/components/Hero/Hero';
import Footer from '@/components/Footer/Footer';
import TeamCard from '@/components/Cards/TeamCard';
import EventCard from '@/components/Cards/EventCard';
import PatronCard from '@/components/Cards/PatronCard';
import { teamMembers } from '@/data/team';
import { events } from '@/data/events';
import { patronos } from '@/data/patronos';
import { recursos } from '@/data/recursos';

import styles from './page.module.css';

export default function Home() {
  const proximosEventos = events.filter(e => e.estado === 'proximo').sort((a, b) => 
    new Date(a.fechaInicio) - new Date(b.fechaInicio)
  );

  return (
    <>
      <Header />
      <Hero />

      <main>
        {/* SECCIÓN 1: NOSOTROS */}
        <section id="nosotros" className={styles.section}>
          <div className={styles.container}>
            <h2>Quiénes Somos</h2>
            <div className={styles.intro}>
              <p>
                Tábano es un grupo de amigos, profesores y profesionales que nos reunimos por compartir 
                el mismo amor a la tradición occidental, clásica y cristiana. Tenemos una profunda vocación 
                a la enseñanza y a la difusión efectiva de los valores trascendentes de esa tradición en 
                la que nos insertamos.
              </p>
            </div>
            <div className={styles.subseccion}>
              <h3>Nuestros fundamentos</h3>
              <p>
                Estamos asentados en tres pilares: la formación intelectual en las artes liberales, 
                la cultura de vida conforme a los valores católicos, y la docencia en todos los niveles, 
                el estudio académico y la vida cultural. Estos cimientos nos vienen de nuestros padres, 
                maestros, profesores, académicos y amigos. Por eso queremos cultivar nuestras almas 
                y las de los demás a través de la enseñanza y el ejemplo.
              </p>
            </div>
          </div>
        </section>

        {/* SECCIÓN 2: MISIÓN */}
        <section id="mision" className={styles.section}>
          <div className={styles.container}>
            <h2>Nuestra Misión</h2>
            <div className={styles.intro}>
              <p>
                Queremos dar a conocer las artes liberales y favorecer la formación de formadores. 
                Una educación de excelencia en los niveles terciario, universitario y de posgrado 
                asegura una buena formación para nuestros hijos y las futuras generaciones.
              </p>
            </div>
            
            <div className={styles.subseccion}>
              <h3>El diagnóstico</h3>
              <p>
                Colaboramos para revertir la crisis educativa que es particularmente aguda en Hispanoamérica. 
                Enfrentamos una generación que apenas lee, escribe ni calcula adecuadamente; jóvenes incapaces 
                de pensar un proyecto de vida con sentido; fragmentación entre matrimonio, familia, amistad, 
                trabajo y vida cultural.
              </p>
            </div>

            <div className={styles.subseccion}>
              <h3>Nuestra propuesta</h3>
              <p>
                Repensar la educación desde una concepción más conforme a la naturaleza humana. 
                Para ello, nos inscribimos en la línea de una tradición bimilenaria que nos dejó 
                un inmenso legado del que todos podemos aprender.
              </p>
            </div>
          </div>
        </section>

        {/* SECCIÓN 3: FUNDAMENTOS */}
        <section id="fundamentos" className={styles.section}>
          <div className={styles.container}>
            <h2>Los Principios que nos Sustentan</h2>
            
            <div className={styles.subseccion}>
              <h3>El realismo cristiano</h3>
              <p>
                Es la filosofía que reconoce y tematiza la posibilidad efectiva de descubrir los primeros 
                principios del ser, del conocer y del obrar. Lo hace a través de la inducción en materia 
                necesaria, a partir del contacto del <em>noûs</em> —el intelecto— con la realidad efectiva, 
                es decir, con la realidad extramental.
              </p>
            </div>

            <div className={styles.subseccion}>
              <h3>La realidad es nuestro punto de partida</h3>
              <p>
                El contacto con las cosas tal cual son es el pivote sobre el que se apoya la filosofía 
                realista y de la que abreva también la teología cristiana. Los primeros principios 
                metafísicos, gnoseológicos y prácticos son los fundamentos últimos de la educación, 
                porque allí operan como sustento del pensamiento y de la realidad.
              </p>
            </div>
          </div>
        </section>

        {/* SECCIÓN 4: EQUIPO */}
        <section id="equipo" className={styles.section}>
          <div className={styles.container}>
            <h2>Quiénes Somos (Nombres y Rostros)</h2>
            <div className={styles.cardGrid}>
              {teamMembers.map(member => (
                <TeamCard key={member.id} member={member} />
              ))}
            </div>
          </div>
        </section>

        {/* SECCIÓN 5: PATRONOS */}
        <section id="patronos" className={styles.section}>
          <div className={styles.container}>
            <h2>Nuestros Patronos</h2>
            <p className={styles.intro} style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 50px' }}>
              Los santos son modelos que la Iglesia nos propone para que intercedan por nosotros, 
              nos guíen y nos inspiren. En medio de los desafíos de este mundo, queremos peregrinar 
              con una esperanza viva que nos anime a realizar grandes empresas.
            </p>
            <div className={styles.cardGrid}>
              {patronos.map(patrono => (
                <PatronCard key={patrono.id} patrono={patrono} />
              ))}
            </div>
          </div>
        </section>

        {/* SECCIÓN 6: EVENTOS */}
        <section id="eventos" className={styles.section}>
          <div className={styles.container}>
            <h2>Eventos y Actividades</h2>
            <div className={styles.cardGrid}>
              {proximosEventos.map(event => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          </div>
        </section>

        {/* SECCIÓN 7: ARTES LIBERALES */}
        <section id="artes-liberales" className={styles.section}>
          <div className={styles.container}>
            <h2>Descubriendo las Artes Liberales</h2>
            <p className={styles.intro}>
              Las artes liberales son el corazón de la educación clásica: aquellas disciplinas que 
              liberan la mente y la preparan para pensar. Se dividen en dos ciclos complementarios 
              que constituyen el fundamento del saber occidental.
            </p>

            <div className={styles.twoColumn}>
              <div className={styles.subseccion}>
                <h3>El Trivium</h3>
                <p><strong>Gramática:</strong> El arte de las palabras y las primeras reglas del lenguaje.</p>
                <p><strong>Lógica:</strong> El arte del pensamiento correcto y el razonamiento válido.</p>
                <p><strong>Retórica:</strong> El arte de comunicar la verdad con belleza y persuasión.</p>
              </div>
              <div className={styles.subseccion}>
                <h3>El Quadrivium</h3>
                <p><strong>Aritmética:</strong> La ciencia de los números y sus proporciones.</p>
                <p><strong>Geometría:</strong> La ciencia de las formas y el espacio.</p>
                <p><strong>Música:</strong> El arte de la armonía y las proporciones sonoras.</p>
                <p><strong>Astronomía:</strong> La ciencia de los astros y el orden del cosmos.</p>
              </div>
            </div>

            <div className={styles.diplomado}>
              <h3>Próximamente: Diplomado en Artes Liberales</h3>
              <p>
                Primer diplomado universitario: "Renovar la educación desde el espíritu clásico"
              </p>
            </div>
          </div>
        </section>

        {/* SECCIÓN 8: RECURSOS */}
        <section id="recursos" className={styles.section}>
          <div className={styles.container}>
            <h2>Recursos para Profundizar</h2>

            {/* Lecturas */}
            <div className={styles.subseccion}>
              <h3>Lecturas Recomendadas</h3>
              <p>{recursos.lecturas.intro}</p>
              <ul className={styles.resourceList}>
                {recursos.lecturas.libros.map((libro, idx) => (
                  <li key={idx}>
                    <a href={libro.url} target="_blank" rel="noopener noreferrer">
                      <strong>{libro.autor}.</strong> <em>{libro.titulo}</em> ({libro.year})
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Sitios */}
            <div className={styles.subseccion}>
              <h3>Sitios Recomendados</h3>
              <p>{recursos.sitios.intro}</p>
              <ul className={styles.resourceList}>
                {recursos.sitios.instituciones.map((sitio, idx) => (
                  <li key={idx}>
                    <a href={sitio.url} target="_blank" rel="noopener noreferrer">
                      <strong>{sitio.nombre}</strong>
                    </a>
                    {' '}— {sitio.descripcion}
                  </li>
                ))}
              </ul>
            </div>

            {/* Documentos Vaticanos */}
            <div className={styles.subseccion}>
              <h3>Documentos de la Iglesia</h3>
              <p>{recursos.documentosVaticanos.intro}</p>
              <ul className={styles.resourceList}>
                {recursos.documentosVaticanos.documentos.map((doc, idx) => (
                  <li key={idx}>
                    <a href={doc.url} target="_blank" rel="noopener noreferrer">
                      <em>{doc.titulo}</em>, {doc.tipo} de {doc.autor}, {doc.year}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
