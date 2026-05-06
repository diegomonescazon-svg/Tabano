/**
 * RECURSOS PARA PROFUNDIZAR
 * 
 * Secciones: Lecturas, Sitios, Documentos Vaticanos
 */

export const recursos = {
  lecturas: {
    titulo: "Lecturas Recomendadas",
    intro: "Estos textos fundamentan la pedagogía de las artes liberales desde perspectivas diversas: desde la propuesta clásica hasta la reflexión teológica contemporánea. Son lecturas para formadores, padres y educadores interesados en renovar la educación.",
    libros: [
      {
        id: 1,
        autor: "Brann, Eva",
        titulo: "A Manifesto for Liberal Education",
        year: 2010,
        tipo: "ensayo",
        url: "https://theimaginativeconservative.org/2019/03/manifesto-liberal-education-eva-brann-90.html"
      },
      {
        id: 2,
        autor: "Sayers, Dorothy",
        titulo: "Las herramientas perdidas del aprendizaje",
        year: 1947,
        tipo: "ensayo",
        url: "https://www.contra-mundum.org/index_htm_files/Lost_Tools_Learning.pdf"
      },
      {
        id: 3,
        autor: "Quinn, Dennis",
        titulo: "Educación por las musas",
        year: 2002,
        tipo: "libro",
        url: "https://auscultaofili.wordpress.com/2018/04/27/educacion-por-las-musas/"
      },
      {
        id: 4,
        autor: "Randle, Patricio",
        titulo: "La significación de las artes liberales en la educación cristiana",
        year: 2010,
        tipo: "artículo",
        url: "https://repositorio.uca.edu.ar/bitstream/123456789/4021/1/sapientia142.pdf"
      },
      {
        id: 5,
        autor: "Pieper, Josef",
        titulo: "Ocio y culto",
        year: 1948,
        tipo: "libro",
        url: "https://www.ediciones-encuentro.es/libro/ocio-y-culto/"
      }
    ]
  },
  sitios: {
    titulo: "Sitios Recomendados",
    intro: "Instituciones de referencia en educación clásica y católica que ofrecen recursos, curricula, comunidad y orientación pedagógica.",
    instituciones: [
      {
        id: 1,
        nombre: "Circe Institute",
        url: "https://circeinstitute.org/",
        descripcion: "Centro dedicado a la renovación de la educación clásica cristiana",
        pais: "USA"
      },
      {
        id: 2,
        nombre: "Chester School Network",
        url: "https://chestertonschoolsnetwork.org/",
        descripcion: "Red de escuelas inspiradas en G.K. Chesterton y la tradición católica",
        pais: "Internacional"
      },
      {
        id: 3,
        nombre: "Catholic Liberal Education",
        url: "https://catholicliberaleducation.org/",
        descripcion: "Plataforma de educación católica liberal con recursos y comunidad",
        pais: "USA"
      },
      {
        id: 4,
        nombre: "Escuelas Pías de Argentina",
        url: "https://escuelaspiasdeargentina.com/",
        descripcion: "Tradición de educación católica en Hispanoamérica",
        pais: "Argentina"
      },
      {
        id: 5,
        nombre: "Gratis Date",
        url: "https://gratisdate.org/",
        descripcion: "Recursos educativos y formación en línea de acceso libre",
        pais: "Hispanoamérica"
      }
    ]
  },
  documentosVaticanos: {
    titulo: "Documentos de la Iglesia",
    intro: "La Iglesia Católica ha reflexionado sistemáticamente sobre la educación cristiana desde el Concilio Vaticano I hasta nuestros días. Estos documentos son la fuente magisterial de nuestra concepción de la educación.",
    documentos: [
      {
        id: 1,
        titulo: "Divini Illius Magistri",
        tipo: "Carta Encíclica",
        autor: "SS Pío XI",
        year: 1929,
        url: "https://www.vatican.va/content/pius-xi/es/encyclicals/documents/hf_p-xi_enc_31121929_divini-illius-magistri.html"
      },
      {
        id: 2,
        titulo: "Gravissimum Educationis",
        tipo: "Declaración",
        autor: "Concilio Vaticano II",
        year: 1965,
        url: "https://www.vatican.va/archive/hist_councils/ii_vatican_council/documents/vat-ii_decl_19651028_gravissimum-educationis_es.html"
      },
      {
        id: 3,
        titulo: "La Escuela Católica",
        tipo: "Documento",
        autor: "Sagrada Congregación para la Educación Católica",
        year: 1977,
        url: "https://www.vatican.va/roman_curia/congregations/ccatheduc/documents/rc_con_ccatheduc_doc_19770319_catholic-school_es.html"
      },
      {
        id: 4,
        titulo: "Fides et Ratio",
        tipo: "Carta Encíclica",
        autor: "SS Juan Pablo II",
        year: 1998,
        url: "https://www.vatican.va/content/john-paul-ii/es/encyclicals/documents/hf_jp-ii_enc_15101998_fides-et-ratio.html"
      },
      {
        id: 5,
        titulo: "Ex Corde Ecclesiae",
        tipo: "Constitución Apostólica",
        autor: "SS Juan Pablo II",
        year: 1990,
        url: "https://www.vatican.va/content/john-paul-ii/es/apost_constitutions/documents/hf_jp-ii_apc_15081990_ex-corde-ecclesiae.html"
      },
      {
        id: 6,
        titulo: "Catechesi Tradendae",
        tipo: "Exhortación Apostólica",
        autor: "SS Juan Pablo II",
        year: 1979,
        url: "https://www.vatican.va/content/john-paul-ii/es/apost_exhortations/documents/hf_jp-ii_exh_16101979_catechesi-tradendae.html"
      }
    ]
  }
};

/**
 * INSTRUCCIONES:
 * 
 * 1. Para agregar una lectura: copia la estructura y agrégala a "libros"
 * 2. Para agregar un sitio: copia la estructura y agrégala a "instituciones"
 * 3. Para agregar un documento: copia la estructura y agrégala a "documentos"
 * 
 * Valida que las URLs sean correctas antes de publicar.
 * Los documentos vaticanos siempre van con acceso a vatican.va
 */
