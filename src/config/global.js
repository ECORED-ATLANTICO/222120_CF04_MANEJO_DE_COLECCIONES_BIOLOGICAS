export default {
  global: {
    Name: 'Procedimientos para la trazabilidad y monitoreo en colecciones biológicas',
    Description:
      'El componente formativo Procedimientos para la trazabilidad y monitoreo en colecciones biológicas fortalece las competencias del aprendiz en identificación, catalogación, gestión de información e inventarios, y trazabilidad de especímenes. Asimismo, aborda el monitoreo ambiental, las inspecciones, el registro de alteraciones y la aplicación de acciones preventivas y correctivas, incluyendo medidas de seguridad, evaluación de resultados y actualización de planes de manejo para contribuir a la conservación del patrimonio biológico.',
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
        download: 'downloads/222120_CF04_CFA.pdf',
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
      termino: '<em>Acronym</em> (Acrónimo de Colección)',
      significado:
        'Código alfabético único de identificación institucional (ej., MHN-UIS, CFA) que precede al número de catálogo de un espécimen en publicaciones científicas.',
    },
    {
      termino: 'Alizarina',
      significado:
        'Colorante orgánico sintético utilizado en técnicas de transparentado esquelético para teñir selectivamente el tejido óseo calcificado de rojo.',
    },
    {
      termino: 'Biodeterioro',
      significado:
        'Alteración, degradación o destrucción irreversible de los materiales de una colección causada por la acción de agentes biológicos como hongos, bacterias e insectos plaga.',
    },
    {
      termino: 'Colección de referencia',
      significado:
        'Acervo de especímenes debidamente preservados, catalogados y organizados sistemáticamente, que sirve como base para investigaciones científicas y comparaciones taxonómicas.',
    },
    {
      termino: 'Conservación preventiva',
      significado:
        'Conjunto de estrategias y controles ambientales indirectos (temperatura, humedad, luz, asepsia) diseñados para mitigar riesgos y prevenir el deterioro de los acervos antes de que ocurra el daño.',
    },
    {
      termino: 'Cuarentena',
      significado:
        'Procedimiento de aislamiento profiláctico y tratamiento térmico por congelación al que se somete todo material biológico antes de su ingreso a los depósitos para prevenir plagas.',
    },
    {
      termino: 'Curaduría científica',
      significado:
        'Gestión especializada que abarca el cuidado físico, mantenimiento, ordenamiento taxonómico y administración de los datos asociados a los especímenes de una colección.',
    },
    {
      termino: 'Darwin Core',
      significado:
        'Estándar internacional de informática biológica que define un conjunto de términos y atributos normalizados para facilitar el intercambio de datos sobre biodiversidad.',
    },
    {
      termino: 'Derméstidos',
      significado:
        'Coleópteros de la familia Dermestidae (ej., <em>Dermestes maculatus</em>) cuyas larvas necrofágas se utilizan para la limpieza ósea o constituyen plagas destructivas en pieles secas.',
    },
    {
      termino: 'Espécimen tipo',
      significado:
        'Ejemplar de referencia física sobre el cual se fundamenta la descripción científica original y el nombre de un nuevo taxón.',
    },
    {
      termino: 'Etanol',
      significado:
        'Alcohol etílico reactivo utilizado comúnmente en concentraciones del 70 % al 80 % como medio de conservación química a largo plazo para colecciones húmedas.',
    },
    {
      termino: 'Fijación celular',
      significado:
        'Proceso químico reactivo que detiene la autolisis de los tejidos y preserva la estructura celular mediante el uso de reactivos como el formol tamponado.',
    },
    {
      termino: 'Formaldehído (formol)',
      significado:
        'Gas soluble en agua (utilizado en solución acuosa al 10 %) empleado como fijador celular principal, de manejo restringido por su toxicidad y carcinogenicidad (Barreiro Rodríguez et al., 1994, p. 44).',
    },
    {
      termino: 'Georreferenciación',
      significado:
        'Asignación de coordenadas geográficas numéricas derivadas a partir de descripciones textuales de localidades de colecta mediante herramientas de SIG.',
    },
    {
      termino: 'Holotipo',
      significado:
        'Espécimen único designado formalmente por el autor de una especie como el patrón tipo definitorio del taxón.',
    },
    {
      termino: 'Maceración',
      significado:
        'Proceso de ablandamiento y digestión orgánica del tejido muscular adherido a los huesos mediante la acción de cultivos bacterianos o químicos (Barreiro Rodríguez et al., 1994, p. 43; Fundación de Historia Natural Félix de Azara, 2013, p. 4).',
    },
    {
      termino: 'Paratipo',
      significado:
        'Cada uno de los especímenes adicionales de la serie tipo catalogados en la descripción original de una especie, excluyendo el holotipo.',
    },
    {
      termino: 'Taxidermia',
      significado:
        'Arte y técnica curatorial de disecar, curar y montar pieles de animales sobre estructuras artísticas que reproducen su anatomía viva.',
    },
    {
      termino: 'Termohigrómetro',
      significado:
        'Instrumento de medición utilizado para registrar de forma continua las variaciones de temperatura y humedad relativa en un depósito.',
    },
    {
      termino: 'Trazabilidad de datos',
      significado:
        'Capacidad de rastrear el historial, ubicación, intervenciones físicas y citaciones de un espécimen desde su colecta en campo hasta su publicación digital.',
    },
  ],
  referencias: [
    {
      referencia:
        'Arbeláez-Cortés, E., Criales-Hernández, M. I., Ramírez, M. P., Serrano, V. H., Miranda, D. R., Fuentes Lorenzo, J. L., Marchant, S. A., & Castaño, A. F. (2019). Protocolo de manejo de las colecciones biológicas de la Universidad Industrial de Santander (versión 4.0). Escuela de Biología, Facultad de Ciencias, Universidad Industrial de Santander.',
      link: 'https://bio.uis.edu.co/eisi/images/ArchivosEditor/20200217154231-20200211152521-protocolo_de_colecciones_uis_v40-1.pdf',
    },
    {
      referencia:
        'Bandala López, A. Y. (2022). Procedimientos para el manejo, preservación y computarización de ejemplares mamíferos para las colecciones científicas [Tesis de Licenciatura, Universidad Autónoma Metropolitana Unidad Xochimilco].',
      link: 'https://repositorio.xoc.uam.mx/jspui/bitstream/123456789/26479/1/250095.pdf',
    },
    {
      referencia:
        'Barreiro Rodríguez, J., González Fernández, J. E., & Rey Fraile, I. (1994). Las colecciones de vertebrados: Uso y gestión. En B. Sanchíz (Ed.), Manual de catalogación y gestión de las colecciones científicas de Historia Natural (pp. 21-80). Museo Nacional de Ciencias Naturales, CSIC.',
      link: '',
    },
    {
      referencia:
        'Chapman, A. D., & Wieczorek, J. R. (2020). Guía de buenas prácticas de georreferenciación. Secretariado de GBIF.',
      link: 'https://docs.gbif.org/georeferencing-best-practices/1.0/es/guia-de-buenas-practicas-de-georreferenciacion.es.pdf',
    },
    {
      referencia:
        'Consejo Internacional de Museos. (s. f.). Normas y directrices.',
      link: 'https://icom.museum/wp-content/uploads/2022/03/Accessioning-Guidelines_ES.pdf',
    },
    {
      referencia:
        'Fundación de Historia Natural Félix de Azara. (2013). Reglamento para el manejo de las colecciones científicas. Universidad Maimónides.',
      link: 'https://www.fundacionazara.org.ar/img/colecciones/reglamento-de-colecciones-cientificas.pdf',
    },
    {
      referencia:
        'Secretariado de GBIF & Asociación Internacional para la Evaluación de Impactos. (2020). Buenas prácticas para la publicación de datos sobre biodiversidad procedentes de evaluaciones de impacto ambiental.',
      link: 'https://docs.gbif.org/eia-best-practices/1.0/es/buenas-practicas-para-la-publicacion-de-datos-sobre-biodiversidad-procedentes-de-evaluaciones-de-impacto-ambiental.es.pdf',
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
          nombre: 'Diana Zuleyi Cruz Gonzáles',
          cargo: 'Instructora G20',
          centro: 'Centro Biotecnológico del Caribe Regional Cesar',
        },
        {
          nombre: 'Margarita Inés Viloria Villegas',
          cargo: 'Profesional G04',
          centro: 'Centro Biotecnológico del Caribe Regional Cesar',
        },
        {
          nombre: 'Jhon Cesar Neita',
          cargo: 'Curador',
          centro: 'Instituto Alexander Von Humboldt',
        },
        {
          nombre: 'Daniel Jara Hurtado',
          cargo: 'Curador',
          centro: 'Instituto Alexander Von Humboldt',
        },
        {
          nombre: 'Jair Coll Gallardo',
          cargo: 'Evaluador Instruccional ',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
      ],
    },
    {
      titulo: 'DISEÑO Y DESARROLLO DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Carmen Alicia Martínez Torres',
          cargo: 'Diseñadora de contenidos digitales',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Fabio Fonseca Arguelles',
          cargo: 'Desarrollador <i>full stack</i>',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Zuleidy María Ruiz Torres',
          cargo: 'Guionista',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario del Huila - Regional Huila ',
        },
        {
          nombre: 'Juan Felipe Cuenca Chacón',
          cargo: 'Guionista',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario del Huila - Regional Huila',
        },
        {
          nombre: 'María Carolina Tamayo López',
          cargo: 'Locutora',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario del Huila - Regional Huila',
        },
        {
          nombre: 'German Acosta Ramo',
          cargo: 'Locutor',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario del Huila - Regional Huila',
        },
        {
          nombre: 'José Eduardo Solano Rivero',
          cargo: 'Animador y productor audiovisual',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario del Huila - Regional Huila',
        },
      ],
    },
    {
      titulo: 'VALIDACIÓN RECURSO EDUCATIVO DIGITAL',
      autores: [
        {
          nombre: 'Laura Daniela Burgos Rueda',
          cargo: 'Evaluadora de contenidos inclusivos y accesibles',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico ',
        },
        {
          nombre: 'Luz Karime Amaya Cabra',
          cargo: 'Validadora y vinculadora de recursos educativos digitales',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Luis Gabriel Urueta',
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
