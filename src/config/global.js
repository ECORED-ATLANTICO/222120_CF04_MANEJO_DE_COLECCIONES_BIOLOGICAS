export default {
  global: {
    Name: 'Procedimientos para la trazabilidad y monitoreo en colecciones biológicas',
    Description:
      'Este componente formativo desarrolla los conocimientos y procedimientos necesarios para gestionar la información asociada a especímenes biológicos, aplicar métodos de preservación preliminar y mantener su integridad durante la recolección, identificación, embalaje y transporte hasta el laboratorio o la colección biológica. Asimismo, aborda la verificación de las condiciones de conservación y la trazabilidad del material recolectado.',
    imagenBannerPrincipal: '@/assets/curso/portada/banner-principal.png',
    fondoBannerPrincipal: '@/assets/curso/portada/fondo-banner-principal.png',
  },
  menuPrincipal: {
    menu: [
      {
        nombreRuta: 'inicio',
        icono: 'fas fa-home',
        titulo: 'Volver al inicio',
      },
      {
        nombreRuta: 'introduccion',
        icono: 'fas fa-info-circle',
        titulo: 'Introducción',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'tema1',
        numero: '1',
        titulo: 'Identificación y catalogación de especímenes biológicos ',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '1.1',
            titulo:
              'Materiales, sistemas y especificaciones técnicas de etiquetado',
            hash: 't_1_1',
          },
          {
            numero: '1.2',
            titulo:
              'Procedimientos de identificación, codificación y catalogación de especímenes',
            hash: 't_1_2',
          },
          {
            numero: '1.3',
            titulo:
              'Verificación de correspondencia entre especímenes, etiquetas y registros',
            hash: 't_1_3',
          },
        ],
      },
      {
        nombreRuta: 'tema2',
        numero: '2',
        titulo:
          'Gestión de información y trazabilidad de colecciones biológicas',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '2.1',
            titulo:
              'Registro de datos biológicos, información de colecta y documentación audiovisual',
            hash: 't_2_1',
          },
          {
            numero: '2.2',
            titulo:
              'Sistematización de información mediante formatos, bases de datos y estándares de biodiversidad',
            hash: 't_2_2',
          },
          {
            numero: '2.3',
            titulo:
              'Administración de inventarios y trazabilidad de movimientos, consultas y préstamos',
            hash: 't_2_3',
          },
        ],
      },
      {
        nombreRuta: 'tema3',
        numero: '3',
        titulo:
          'Monitoreo de las condiciones de conservación de colecciones biológicas',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '3.1',
            titulo:
              'Variables ambientales, instrumentos y técnicas de medición',
            hash: 't_3_1',
          },
          {
            numero: '3.2',
            titulo:
              'Procedimientos y frecuencias de inspección de especímenes y áreas de almacenamiento',
            hash: 't_3_2',
          },
          {
            numero: '3.3',
            titulo:
              'Identificación y registro de alteraciones físicas, químicas y biológicas',
            hash: 't_3_3',
          },
        ],
      },
      {
        nombreRuta: 'tema4',
        numero: '4',
        titulo: 'Acciones preventivas y correctivas en colecciones biológicas',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '4.1',
            titulo:
              'Evaluación de riesgos y selección de acciones preventivas y correctivas',
            hash: 't_4_1',
          },
          {
            numero: '4.2',
            titulo:
              'Procedimientos de intervención y medidas de seguridad según requerimientos técnicos',
            hash: 't_4_2',
          },
          {
            numero: '4.3',
            titulo:
              'Evaluación de resultados, registro de novedades y actualización de planes de manejo',
            hash: 't_4_3',
          },
        ],
      },
    ],
    subMenu: [
      {
        icono: 'fas fa-sitemap',
        titulo: 'Síntesis',
        nombreRuta: 'sintesis',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'actividad',
        icono: 'far fa-question-circle',
        titulo: 'Actividad didáctica',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'glosario',
        icono: 'fas fa-sort-alpha-down',
        titulo: 'Glosario',
      },
      {
        icono: 'fas fa-book',
        titulo: 'Referencias bibliográficas',
        nombreRuta: 'referencias',
      },
      {
        icono: 'fas fa-file-pdf',
        titulo: 'Descargar PDF',
        download: 'downloads/dist.pdf',
      },
      {
        icono: 'fas fa-download',
        titulo: 'Descargar material',
        download: 'downloads/material.zip',
      },
      {
        icono: 'far fa-registered',
        titulo: 'Créditos',
        nombreRuta: 'creditos',
      },
    ],
  },
  glosario: [
    {
      termino: 'Biodiversidad',
      significado:
        'Variedad de organismos, ecosistemas y relaciones biológicas presentes en un territorio.',
    },
    {
      termino: 'Bioseguridad',
      significado:
        'Medidas para prevenir riesgos biológicos durante la manipulación de organismos y muestras.',
    },
    {
      termino: 'Colección biológica',
      significado:
        'Conjunto organizado de especímenes conservados con información asociada para fines científicos.',
    },
    {
      termino: 'Conservación',
      significado:
        'Acciones destinadas a mantener la integridad y características de un espécimen.',
    },
    {
      termino: 'Contaminación cruzada',
      significado:
        'Transferencia no deseada de material biológico entre muestras, instrumentos u organismos.',
    },
    {
      termino: 'Coordenadas geográficas',
      significado:
        'Valores que permiten determinar la ubicación de un punto sobre la superficie terrestre.',
    },
    {
      termino: 'Espécimen biológico',
      significado:
        'Organismo silvestre vivo o muerto, o cualquiera de sus productos, partes o derivados.',
    },
    {
      termino: 'Esfuerzo de muestreo',
      significado:
        'Cantidad de trabajo aplicada para obtener información mediante un muestreo biológico.',
    },
    {
      termino: 'Georreferenciación',
      significado:
        'Asignación de una ubicación espacial mediante coordenadas geográficas.',
    },
    {
      termino: 'Hábitat',
      significado:
        'Lugar y condiciones ambientales donde vive y se desarrolla un organismo.',
    },
    {
      termino: 'Información asociada',
      significado:
        'Datos relacionados con la identificación, ubicación y características del espécimen recolectado.',
    },
    {
      termino: 'Inspección',
      significado:
        'Revisión sistemática de equipos, muestras, sitios o procedimientos según criterios establecidos.',
    },
    {
      termino: 'Muestra biológica',
      significado:
        'Material obtenido de un organismo o ambiente para estudio, análisis o conservación.',
    },
    {
      termino: 'Muestreo biológico',
      significado:
        'Proceso planificado para obtener información representativa de organismos o muestras.',
    },
    {
      termino: 'Muestreo invasivo',
      significado:
        'Procedimiento que requiere manipulación directa del organismo para obtener una muestra.',
    },
    {
      termino: 'Muestreo no invasivo',
      significado:
        'Obtención de material biológico sin manipular directamente al organismo.',
    },
    {
      termino: 'Permiso de recolección',
      significado:
        'Autorización requerida para determinadas actividades de recolección de especímenes silvestres.',
    },
    {
      termino: 'Preservación',
      significado:
        'Aplicación de procedimientos para evitar o retardar el deterioro de una muestra.',
    },
    {
      termino: 'Preservante',
      significado:
        'Sustancia utilizada para conservar determinadas características de una muestra biológica.',
    },
    {
      termino: 'Representatividad',
      significado:
        'Correspondencia entre la muestra obtenida y las características del universo estudiado.',
    },
    {
      termino: 'SIG',
      significado:
        'Sistema para gestionar, analizar y representar información relacionada con ubicaciones geográficas.',
    },
    {
      termino: 'SST',
      significado:
        'Conjunto de acciones destinadas a prevenir riesgos derivados de las actividades laborales.',
    },
    {
      termino: 'Técnica de recolección',
      significado:
        'Método utilizado para obtener organismos o muestras según el objetivo del proyecto.',
    },
  ],
  referencias: [
    {
      referencia:
        'Autoridad Nacional de Licencias Ambientales. (s. f.). Requisitos del trámite: Permiso de estudio para la recolección de especímenes de especies silvestres de la diversidad biológica con fines de elaboración de estudios ambientales.',
      link: 'https://centromonitoreo.anla.gov.co/tramites-y-servicios/permisos-tramites-ambientales/pe-reef-estudios-ambientales/requisitos-del-tramite-pe-reea',
    },
    {
      referencia:
        'Carreño, M. F., Castaño Rivera, A., Castiblanco, H. D., Lozano Flórez, J., Tobón, J. C., Cifuentes Acevedo, S., Gómez Rangel, S. Y., & Reyes-Amaya, N. (2026). Manual para la toma de muestras biológicas en mamíferos silvestres con fines de investigación y vigilancia de patógenos virales por laboratorio. Instituto de Investigación de Recursos Biológicos Alexander von Humboldt & Instituto Nacional de Salud.',
      link: '',
    },
    {
      referencia:
        'Gonzalez, M. A., & Arenas-Castro, H. (Eds.). (2017). Recolección de tejidos biológicos para análisis genéticos. Instituto de Investigación de Recursos Biológicos Alexander von Humboldt.',
      link: '',
    },
    {
      referencia:
        'Ministerio de Ambiente y Desarrollo Sostenible. (2013). Decreto 1376 de 2013, por el cual se reglamenta el permiso de recolección de especímenes de especies silvestres de la diversidad biológica con fines de investigación científica no comercial.',
      link: '',
    },
    {
      referencia:
        'Ministerio de Ambiente y Desarrollo Sostenible. (2024, 6 de febrero). Resolución 0126 de 2024. Por la cual se establece el listado oficial de las especies silvestres amenazadas de la diversidad biológica colombiana continental y marino-costera.',
      link: 'https://www.minambiente.gov.co/wp-content/uploads/2024/02/Resolucion-0126-de-2024.pdf',
    },
    {
      referencia:
        'Muñoz García, C. I., Rendón Franco, E., López Díaz, O., Ruiz Romero, R. A., Aréchiga Ceballos, N., Villanueva García, C., Rodas-Martínez, A. Z., Valle Lira, C., Trillanes, C., & Arellano Aguilar, O. (2017). Colecta y conservación de muestras de fauna silvestre en condiciones de campo. Universidad Autónoma Metropolitana, Unidad Xochimilco.',
      link: '',
    },
    {
      referencia:
        'Policía Nacional de Colombia. (2021). Toma de muestras biológicas de especies silvestres con fines de identificación (2DC-GU-0053). Policía Nacional de Colombia.',
      link: '',
    },
    {
      referencia:
        'Presidencia de la República de Colombia. (2013, 27 de diciembre). Decreto 3016 de 2013. Por el cual se reglamenta el permiso de estudio para la recolección de especímenes de especies silvestres de la diversidad biológica con fines de elaboración de estudios ambientales.',
      link: 'https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=59154',
    },
    {
      referencia:
        'Sistema de Información sobre Biodiversidad de Colombia. (s. f.). Estándar <em>Darwin Core</em>.',
      link: 'https://biodiversidad.co/elementos-darwin-core',
    },
    {
      referencia:
        'Soto-Calderón, I. D., Salazar-Meneses, M. F., Maldonado, A. M., Mendoza, A. P., Del Valle-Useche, C. M., & Ussa-Pérez, D. A. (Eds.). (2023). Guía para la colecta de muestras biológicas de especies silvestres para análisis genéticos (versión 1.0). Universidad de Antioquia.',
      link: 'https://www.entropika.org/_files/ugd/beb95d_82c3f05cb21a465b8e0f5e7656b4a04d.pdf',
    },
    {
      referencia:
        'Villarreal, H., Álvarez, M., Córdoba-Córdoba, S., Escobar, F., Fagua, G., Gast, F., Mendoza-Cifuentes, H., Ospina, M., & Umaña, A. M. (2004). Manual de métodos para el desarrollo de inventarios de biodiversidad. Instituto de Investigación de Recursos Biológicos Alexander von Humboldt.',
      link: 'https://www.zin.ru/animalia/coleoptera/pdf/villareal_et_al_2004.pdf',
    },
  ],
  creditos: [
    {
      titulo: 'ECOSISTEMA DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Claudia Johanna Gómez Pérez',
          cargo:
            'Profesional G06. Responsable Ecosistema Virtual de Recursos Educativos Digitales',
          centro: 'Centro Agroturístico - Regional Santander',
        },
        {
          nombre: 'Miguel de Jesús Paredes Maestre ',
          cargo: 'Responsable de línea de producción',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
      ],
    },
    {
      titulo: 'CONTENIDO INSTRUCCIONAL',
      autores: [
        {
          nombre: 'Nombre responsable',
          cargo: 'Nombre del rol',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Nombre responsable',
          cargo: 'Nombre del rol',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Nombre responsable',
          cargo: 'Nombre del rol',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
      ],
    },
    {
      titulo: 'DISEÑO Y DESARROLLO DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Nombre responsable',
          cargo: 'Diseñador de contenidos',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Nombre responsable',
          cargo: 'Desarrollador <i>full stack</i>',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Alexander Rafael Acosta Bedoya',
          cargo: 'Animador y productor audiovisual',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Nelson Iván Vera Briceño',
          cargo: 'Animador y productor audiovisual',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
      ],
    },
    {
      titulo: 'VALIDACIÓN RECURSO EDUCATIVO DIGITAL',
      autores: [
        {
          nombre: 'Luz Karime Amaya Cabra',
          cargo: 'Evaluador de contenidos inclusivos y accesibles',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Laura Daniela Burgos Rueda',
          cargo: 'Evaluador de contenidos inclusivos y accesibles',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Jonathan Adié Villafañe',
          cargo: 'Validador y vinculador de recursos educativos digitales',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Karine Isabel Ospino Fritz',
          cargo: 'Validador y vinculador de recursos educativos digitales',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
      ],
    },
  ],
  creditosAdicionales: {
    imagenes:
      'Fotografías y vectores tomados de <a href="https://www.freepik.es/" target="_blank">www.freepik.es</a>, <a href="https://www.shutterstock.com/" target="_blank">www.shutterstock.com</a>, <a href="https://unsplash.com/" target="_blank">unsplash.com </a>y <a href="https://www.flaticon.com/" target="_blank">www.flaticon.com</a>',
    creativeCommons:
      'Licencia creative commons CC BY-NC-SA<br><a href="https://creativecommons.org/licenses/by-nc-sa/2.0/" target="_blank">ver licencia</a>',
  },
}
