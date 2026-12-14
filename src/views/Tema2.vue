<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 2
      h1 Gestión de información y trazabilidad de colecciones biológicas 

    .bloque-texto-g.color-acento-contenido.p-3.p-sm-4.p-md-5.mb-5
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema2/1.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 La administración de las colecciones biológicas requiere desarrollar actividades organizadas que permitan conservar la integridad y confiabilidad de la información científica asociada a los especímenes. Para ello, es fundamental establecer criterios que favorezcan la continuidad de los procesos, faciliten el trabajo del personal responsable y reduzcan el riesgo de errores, pérdidas u omisiones. Asimismo, resulta necesario mantener mecanismos de control que permitan consultar y verificar la información durante las diferentes etapas de manejo de los ejemplares. Estas acciones contribuyen a fortalecer la calidad de los procesos institucionales, facilitar las actividades académicas y de investigación, y garantizar que el patrimonio biológico conserve su valor científico a lo largo del tiempo.

    separador
    #t_2_1.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 2.1 Registro de datos biológicos, información de colecta y documentación audiovisual 
    
    .bg-botones.mb-5.z-2(data-aos="fade-up")
      .row.justify-content-center.align-items-center
        .col-lg
          .p-4
            p.mb-0(data-aos="fade-up") La gestión adecuada de las colecciones biológicas requiere mantener información confiable y organizada que permita comprender las características, el origen y la importancia científica de cada ejemplar. Para ello, es fundamental desarrollar actividades que favorezcan la recopilación, conservación y consulta de la información generada durante las diferentes etapas de manejo de los especímenes. Asimismo, se deben aplicar criterios de calidad que permitan evitar pérdidas, omisiones o inconsistencias y facilitar el acceso a la información por parte del personal autorizado. Estas acciones fortalecen la trazabilidad, respaldan los procesos de investigación y contribuyen a preservar el valor científico y documental de las colecciones biológicas a lo largo del tiempo. 
        .col-lg-auto
          figure
            img(src='@/assets/curso/tema2/2.png', alt='')

    .titulo-con-imagen.mb-5.z-2(data-aos="fade-right")
      .titulo-con-imagen__fondo
        img.titulo-con-imagen__imagen(src="@/assets/curso/common/title-icon.png")
        h3.titulo-con-imagen__texto Registros de datos biológicos

    .row.justify-content-center.align-items-center.mb-4.mb-lg-5
      .col-sm-6.col-lg-3
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/tema2/25.png", alt="" data-aos="zoom-in-down")
      .col-lg-9
        p El registro de datos biológicos es el proceso mediante el cual se recopila, documenta y organiza la información científica relacionada con las características de los especímenes que forman parte de una colección biológica. Su finalidad es mantener datos precisos y verificables que permitan reconocer los ejemplares, facilitar su estudio y conservar la información necesaria para futuras investigaciones. 
        .bg-grad-sec-cont.p-4.py-3.mb-4.mb-lg-0.rounded-4
          .row.justify-content-center.align-items-center
            .col-sm-4.col-lg-2.col-xl-1.d-none.d-lg-block
              figure
                img.imgw-60(src='@/assets/curso/tema2/26.png', alt='')
            .col-lg-10.col-xl-11
              p.mb-0 Estos registros deben elaborarse siguiendo criterios institucionales y procedimientos estandarizados, con el propósito de garantizar la calidad, integridad y trazabilidad de la información. Cada dato debe registrarse de manera clara, utilizando criterios técnicos que faciliten su interpretación y permitan relacionarlo con el ejemplar correspondiente. 

    .row.justify-content-center.z-2.mb-5
      .col-xl-10
        TabsA.bg-primario-p20
          .tarjeta.bg-primario-p10.p-4.py-5(titulo="Identificación taxonómica")
            .row.justify-content-center.align-items-center
              .col-lg-7
                figure
                  img(src='@/assets/curso/tema2/3.png', alt='')
              .col-lg-5
                p.mb-0 Registrar el nombre científico del organismo y su ubicación dentro de la clasificación biológica, considerando categorías como reino, filo, clase, orden, familia, género y especie. La identificación debe sustentarse en características verificables y fuentes científicas, indicando el nivel taxonómico alcanzado cuando no sea posible determinar la especie.
          .tarjeta.bg-primario-p10.p-4.py-5(titulo="Características morfológicas")
            .row.justify-content-center.align-items-center
              .col-lg-7
                figure
                  img(src='@/assets/curso/tema2/3.png', alt='')
              .col-lg-5
                p.mb-0 Describir los rasgos físicos y anatómicos que permiten reconocer y diferenciar al espécimen, como forma corporal, coloración, estructuras externas, disposición de órganos visibles y características particulares. Esta información facilita los estudios comparativos y contribuye a verificar su identificación taxonómica. 
          .tarjeta.bg-primario-p10.p-4.py-5(titulo="Sexo del espécimen")
            .row.justify-content-center.align-items-center
              .col-lg-7
                figure
                  img(src='@/assets/curso/tema2/3.png', alt='')
              .col-lg-5
                p.mb-0 Registrar el sexo biológico del organismo cuando pueda determinarse mediante características observables o procedimientos técnicos apropiados. Este dato es relevante para estudiar diferencias morfológicas, aspectos reproductivos y variaciones entre individuos de una misma especie. Cuando no pueda establecerse, debe indicarse como no determinado. 
          .tarjeta.bg-primario-p10.p-4.py-5(titulo="Identificación taxonómica")
            .row.justify-content-center.align-items-center
              .col-lg-7
                figure
                  img(src='@/assets/curso/tema2/3.png', alt='')
              .col-lg-5
                p.mb-0 Registrar el nombre científico del organismo y su ubicación dentro de la clasificación biológica, considerando categorías como reino, filo, clase, orden, familia, género y especie. La identificación debe sustentarse en características verificables y fuentes científicas, indicando el nivel taxonómico alcanzado cuando no sea posible determinar la especie.
          .tarjeta.bg-primario-p10.p-4.py-5(titulo="Estado de desarrollo")
            .row.justify-content-center.align-items-center
              .col-lg-7
                figure
                  img(src='@/assets/curso/tema2/3.png', alt='')
              .col-lg-5
                p.mb-0 Identificar la etapa del ciclo de vida en la que se encontraba el organismo al momento de su recolección. Según el grupo biológico, puede corresponder a huevo, larva, pupa, juvenil o adulto. Esta información permite interpretar sus características y reconocer cambios asociados con el crecimiento y desarrollo. 
          .tarjeta.bg-primario-p10.p-4.py-5(titulo="Medidas biométricas")
            .row.justify-content-center.align-items-center
              .col-lg-7
                figure
                  img(src='@/assets/curso/tema2/3.png', alt='')
              .col-lg-5
                p.mb-0 Documentar las dimensiones y características cuantificables del espécimen mediante instrumentos apropiados y unidades estandarizadas. Pueden incluir longitud total, longitud corporal, peso, diámetro o dimensiones de estructuras particulares. Las mediciones deben seleccionarse según el grupo biológico y registrarse con la precisión correspondiente. 
          .tarjeta.bg-primario-p10.p-4.py-5(titulo="Estado del espécimen")
            .row.justify-content-center.align-items-center
              .col-lg-7
                figure
                  img(src='@/assets/curso/tema2/3.png', alt='')
              .col-lg-5
                p.mb-0 Describir las condiciones físicas en las que se encuentra el ejemplar al momento de su ingreso o revisión, identificando si está completo, fragmentado o presenta daños, deformaciones o estructuras ausentes. Este registro permite reconocer alteraciones y establecer una referencia para posteriores evaluaciones de conservación. 
          .tarjeta.bg-primario-p10.p-4.py-5(titulo="Observaciones biológicas")
            .row.justify-content-center.align-items-center
              .col-lg-7
                figure
                  img(src='@/assets/curso/tema2/3.png', alt='')
              .col-lg-5
                p.mb-0 Incorporar información complementaria sobre particularidades del organismo que no estén contempladas en los demás campos. Pueden registrarse variaciones de coloración, estructuras inusuales, características reproductivas, presencia de parásitos visibles u otros rasgos relevantes para su estudio, siempre que estén sustentados en observaciones verificables. 
    
    .row.justify-content-center.mb-5
      .col-lg-10
        .cajon.color-acento-contenido.p-4
          p.mb-0 No todos los datos son aplicables a todos los grupos biológicos. Por ejemplo, el sexo y las medidas corporales pueden resultar fundamentales en una colección zoológica, mientras que en una colección botánica adquieren mayor relevancia las características de hojas, tallos, flores, frutos y otras estructuras vegetales. 

    .titulo-con-imagen.mb-5.z-2(data-aos="fade-right")
      .titulo-con-imagen__fondo
        img.titulo-con-imagen__imagen(src="@/assets/curso/common/title-icon.png")
        h3.titulo-con-imagen__texto Información de colecta

    img(data-aos="fade-up")(src="@/assets/curso/tema2/4.png", alt="")
    .row.justify-content-center.z-2
      .col-lg-10.p-4(data-aos="fade-down")
        div.banner-text.shadow
          p.mb-0 La información de colecta son datos que documentan las circunstancias en las que un espécimen biológico fue recolectado en su entorno natural o en otro lugar de procedencia. Estos registros permiten establecer su origen geográfico, temporal y ambiental, así como identificar a las personas responsables de la actividad. 
      
    p Su importancia radica en que proporcionan el contexto necesario para interpretar científicamente los ejemplares, estudiar su distribución, relacionarlos con las características del hábitat y garantizar la trazabilidad desde el lugar de recolección hasta su incorporación a una colección biológica.  
    p.mb-5 Un registro adecuado facilita la interpretación científica de las muestras, fortalece su trazabilidad y contribuye a mantener su valor para futuras investigaciones. A continuación, se presentan los principales datos que deben considerarse durante este proceso 

    .row.justify-content-center.align-items-center.mb-4.mb-lg-5.z-2
      .col-lg-9
        AcordionA(tipo="b" clase-tarjeta="tarjeta bg-secundario-s5")
          div(titulo="Fecha y lugar de colecta")
            div
              p.mb-0 Registrar el día, mes y año en que se obtuvo el espécimen, así como su ubicación geográfica, incluyendo país, departamento, municipio y localidad específica. Esta información permite establecer la procedencia temporal y espacial del ejemplar y facilita los estudios sobre distribución y estacionalidad de las especies. 
          div(titulo="Coordenadas geográficas")
            div
              p.mb-0 Documentar la latitud y longitud del sitio de recolección, indicando el sistema de referencia utilizado (por ejemplo, WGS84). Estos datos permiten localizar con precisión el punto de colecta y realizar análisis espaciales sobre biodiversidad y distribución de organismos. 
          div(titulo="Responsable y método de colecta")
            div
              p.mb-0 Registrar el nombre de la persona o equipo responsable de la recolección y describir la técnica utilizada para obtener el espécimen. Esta información permite identificar a los participantes, conocer el procedimiento aplicado y verificar su correspondencia con los protocolos y autorizaciones establecidos. 
          div(titulo="Características del hábitat y observaciones de campo")
            div
              p.mb-0 Describir las condiciones del entorno donde se encontró el organismo, incluyendo tipo de ecosistema, cobertura vegetal, sustrato y microhábitat. Complementar con observaciones sobre el comportamiento, interacciones ecológicas y circunstancias particulares del hallazgo. 
          div(titulo="Código o número de colecta")
            div
              p.mb-0 Registrar el identificador asignado durante el trabajo de campo para relacionar el espécimen con sus notas, fotografías y demás evidencias. Este código permite mantener la trazabilidad del material y vincularlo posteriormente con su identificador definitivo dentro del catálogo institucional. 
      .col-sm-6.col-lg-3.d-none.d-lg-block
        figure
          img(data-aos="fade-down-right", src="@/assets/curso/tema2/5.png", alt="")

    .row.justify-content-center.align-items-center.mb-5
      .col-xl-10
        .bg-grad-sec-cont.mb-4.mb-lg-0.rounded-4
          .row.justify-content-center.align-items-center
            .col-lg-9
              .p-4
                p.mb-0 #[strong Nota técnica]: aunque se han seleccionado los ocho datos más representativos para el componente formativo, la altitud y las condiciones ambientales también deben registrarse cuando sean relevantes para el estudio, el protocolo de colecta o las características del grupo biológico. 
            .col-sm-4.col-lg-3.d-none.d-lg-block
              figure
                img.imgw-190(src='@/assets/curso/tema1/11.png', alt='')

    .titulo-con-imagen.mb-5.z-2(data-aos="fade-right")
      .titulo-con-imagen__fondo
        img.titulo-con-imagen__imagen(src="@/assets/curso/common/title-icon.png")
        h3.titulo-con-imagen__texto Documentación audiovisual de especímenes biológicos

    .bg-secundario-s10.mb-5.z-2(data-aos="fade-up")
      .row.justify-content-center.align-items-center
        .col-lg-auto
          figure
            img(src='@/assets/curso/tema2/6.png', alt='')
        .col-lg
          .p-4
            p.mb-0(data-aos="fade-up") En las colecciones biológicas, las fotografías y los videos facilitan la observación de estructuras morfológicas, patrones de coloración, dimensiones y características particulares que pueden resultar importantes para la identificación taxonómica. Asimismo, permiten documentar las condiciones del hábitat, los procedimientos de manipulación y los cambios que pueden presentarse en el estado de conservación de los especímenes. 

    .row.justify-content-center.align-items-center.mb-4.mb-lg-5.z-2
      .col-lg-9
        p Para garantizar su utilidad científica, los archivos audiovisuales deben mantener una relación verificable con el espécimen correspondiente mediante su código de identificación. También es necesario registrar información complementaria, como la fecha de captura, el responsable, el lugar y las características de la imagen o grabación. Los archivos deben almacenarse en formatos apropiados, conservarse sin alteraciones que comprometan su interpretación y contar con mecanismos de respaldo que reduzcan el riesgo de pérdida. 
        p.mb-4.mb-lg-0 En las colecciones biológicas se utilizan diferentes recursos visuales que permiten complementar los registros científicos y documentar las características, condiciones y procedimientos asociados a los especímenes. A continuación, se presentan los principales tipos de documentación audiovisual y sus aplicaciones.
      .col-sm-6.col-lg-3
        figure
          img(data-aos="fade-down-right", src="@/assets/curso/tema2/7.png", alt="")
    
    .titulo-sexto.color-acento-contenido.mb-4
      h5 Tabla 1.
      span Tipos de documentación audio visual
    .tabla-a.color-acento-botones.tabla-a--text-left.mb-5
      table
        thead
          tr(style="background-color: #FFF5EB")
            th Tipo de documentación
            th(colspan="3") Descripción y aplicación
        tbody
          tr(style="background-color: #FFFFFF")
            td #[strong Fotografías generales del espécimen]
            td(colspan="3") Registrar imágenes completas del ejemplar desde diferentes perspectivas, procurando representar sus características externas y su estado físico. Estas fotografías facilitan su reconocimiento, comparación y consulta sin necesidad de manipular directamente el material. 
          tr(style="background-color: #FFFFFF")
            td #[strong Fotografías de detalles morfológicos]
            td(colspan="3") Capturar estructuras específicas, como alas, escamas, hojas, flores, extremidades o características anatómicas relevantes. Pueden utilizarse equipos de aumento y referencias de escala para facilitar la observación y el análisis científico. 
          tr(style="background-color: #FFFFFF")
            td #[strong Fotografías del entorno de colecta]
            td(colspan="3") Documentar las condiciones del lugar donde se obtuvo el espécimen, incluyendo vegetación, sustrato, cuerpos de agua y características del microhábitat. Estas imágenes complementan los registros de procedencia y permiten contextualizar las condiciones ecológicas del organismo. 
          tr(style="background-color: #FFFFFF")
            td #[strong Videos de procedimientos técnicos]
            td(colspan="3") Registrar actividades de manipulación, preparación, catalogación o inspección, cuando exista autorización institucional. Estos materiales permiten documentar la secuencia de trabajo y apoyar procesos de formación, revisión y seguimiento técnico. 
          tr(style="background-color: #FFFFFF")
            td #[strong Registros audiovisuales del estado de conservación]
            td(colspan="3") Obtener imágenes o videos que permitan reconocer alteraciones, daños o cambios en las condiciones del espécimen. La comparación de registros realizados en diferentes fechas facilita el seguimiento y la evaluación de las intervenciones efectuadas. 
          tr(style="background-color: #FFFFFF")
            td #[strong Fotografías de etiquetas y unidades de almacenamiento]
            td(colspan="3") Documentar los códigos de identificación, las etiquetas y las condiciones de ubicación del material. Estas evidencias permiten verificar la correspondencia entre los ejemplares, sus registros documentales y los espacios donde permanecen almacenados. 

    .bg-grad-sec-cont.mb-4.mb-lg-0.rounded-4.p-2
      .row.justify-content-center.align-items-center
        .col-sm-4.col-lg-3.d-none.d-lg-block
          figure
            img.imgw-245(src='@/assets/curso/tema2/8.png', alt='')
        .col-lg-9
          .py-4
            h5.mb-0 Ejemplo práctico 
            p.mb-0 Una colección herpetológica incorpora un espécimen de lagarto identificado con el código HER-00235. Durante su catalogación, el responsable toma fotografías generales del ejemplar, registra detalles de la cabeza y las escamas, e incluye una referencia de escala para facilitar su análisis. 
            p.mb-0 Posteriormente, fotografía la etiqueta y el recipiente de conservación, verifica que todas las imágenes correspondan al mismo código y las incorpora a la base de datos institucional. De esta manera, los investigadores pueden consultar las características del espécimen sin necesidad de manipularlo constantemente. 

    separador
    #t_2_2.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 2.2 Sistematización de información mediante formatos, bases de datos y estándares de biodiversidad 

    .bloque-texto-g.bloque-texto-g--inverso.color-terciario.p-3.p-sm-4.p-md-5.mb-5
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema2/9.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 La adecuada gestión de las colecciones biológicas requiere establecer procedimientos organizados que permitan mantener la calidad, confiabilidad y disponibilidad de la información científica asociada a los especímenes. Para ello, es fundamental contar con mecanismos que faciliten el registro, la organización, la consulta y la actualización de los datos, evitando duplicidades, inconsistencias o pérdidas de información. Asimismo, resulta necesario aplicar criterios técnicos uniformes que favorezcan el intercambio de información entre instituciones y permitan mantener su relación con los ejemplares. Estas acciones fortalecen la trazabilidad, optimizan los procesos de administración y contribuyen al aprovechamiento de las colecciones en actividades académicas y de investigación sobre biodiversidad. 

    .titulo-con-imagen.mb-5.z-2(data-aos="fade-right")
      .titulo-con-imagen__fondo
        img.titulo-con-imagen__imagen(src="@/assets/curso/common/title-icon.png")
        h3.titulo-con-imagen__texto Formatos para el registro de información

    p Los formatos son instrumentos físicos o digitales que permiten recopilar y organizar los datos de los especímenes siguiendo una estructura previamente establecida. Su utilización facilita el diligenciamiento uniforme de la información y permite verificar que los campos requeridos se encuentren completos. 

    p.mb-5 En las colecciones biológicas pueden emplearse diferentes formatos según la actividad realizada 

    .titulo-sexto.color-acento-contenido.mb-4
      h5 Tabla 2.
      span Formatos para registro de información
    .tabla-a.color-acento-botones.tabla-a--text-left.mb-5
      table
        thead
          tr(style="background-color: #FFF5EB")
            th Tipo de formato
            th(colspan="3") Descripción y aplicación
        tbody
          tr(style="background-color: #FFFFFF")
            td #[strong Formato de ingreso de especímenes ]
            td(colspan="3") Registra los datos del material recibido, su procedencia, fecha de ingreso, responsable y condiciones generales. Permite documentar la incorporación inicial de los ejemplares a la colección. 
          tr(style="background-color: #FFFFFF")
            td #[strong Ficha de catalogación]
            td(colspan="3") Organiza la información científica y administrativa del espécimen, incluyendo código, identificación taxonómica, datos de colecta, preparación y ubicación. Facilita su reconocimiento y consulta. 
          tr(style="background-color: #FFFFFF")
            td #[strong Formato de inventario]
            td(colspan="3") Permite relacionar los ejemplares existentes, sus identificadores, cantidades, ubicación y estado general. Se utiliza para verificar la correspondencia entre el material almacenado y los registros institucionales. 
          tr(style="background-color: #FFFFFF")
            td #[strong Formato de movimientos y préstamos]
            td(colspan="3") Documenta los traslados, consultas y préstamos de especímenes, registrando fechas, responsables, motivos y condiciones de devolución. Facilita el seguimiento de los ejemplares. 
          tr(style="background-color: #FFFFFF")
            td #[strong Formato de monitoreo y novedades]
            td(colspan="3") Registra observaciones sobre las condiciones de conservación, alteraciones identificadas y situaciones que requieren atención. Proporciona información para el seguimiento y la toma de decisiones. 

    .titulo-con-imagen.mb-5.z-2(data-aos="fade-right")
      .titulo-con-imagen__fondo
        img.titulo-con-imagen__imagen(src="@/assets/curso/common/title-icon.png")
        h3.titulo-con-imagen__texto Bases de datos

    .row.justify-content-center.align-items-center.mb-4.mb-lg-5
      .col-sm-6.col-lg-3
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/tema2/10.png", alt="" data-aos="zoom-in-down")
      .col-lg-9
        p Las bases de datos son sistemas organizados que permiten almacenar, consultar, relacionar y actualizar información sobre los especímenes de una colección. Mediante estas herramientas es posible administrar grandes cantidades de registros, localizar ejemplares, controlar inventarios y conservar el historial de las actividades realizadas. 
        .bg-grad-sec-cont.p-4.py-3.mb-4.mb-lg-0.rounded-4
          .row.justify-content-center.align-items-center
            .col-sm-4.col-lg-2.col-xl-1.d-none.d-lg-block
              figure
                img.imgw-60(src='@/assets/curso/tema2/24.png', alt='')
            .col-lg-10.col-xl-11
              p.mb-0 Su utilización contribuye a mejorar la eficiencia de los procedimientos y disminuye el riesgo de pérdida o duplicación de información. Dependiendo del tamaño de la colección, pueden utilizarse hojas de cálculo estructuradas, bases de datos relacionales o sistemas especializados. 

    .titulo-sexto.color-acento-contenido.mb-4
      h5 Tabla 3.
      span Herramientas utilizadas como bases de datos
    .tabla-a.color-acento-botones.tabla-a--text-left.mb-5
      table
        thead
          tr(style="background-color: #FFF5EB")
            th Herramienta
            th(colspan="3") Descripción y aplicación
        tbody
          tr(style="background-color: #FFFFFF")
            td #[strong Hojas de cálculo]
            td(colspan="3") Permiten organizar los datos mediante filas y columnas, aplicar filtros, realizar búsquedas y verificar información. Son útiles para inventarios pequeños y registros básicos de especímenes. 
          tr(style="background-color: #FFFFFF")
            td #[strong Bases de datos relacionales]
            td(colspan="3") Almacenan información en tablas relacionadas mediante identificadores. Facilitan el control de especímenes, eventos de colecta, ubicaciones, determinaciones y movimientos sin repetir innecesariamente los mismos datos. 
          tr(style="background-color: #FFFFFF")
            td #[strong Sistemas especializados de colecciones]
            td(colspan="3") Son aplicaciones diseñadas para gestionar la información de ejemplares científicos, incluyendo catalogación, registros taxonómicos, documentación asociada, consultas y seguimiento. 
          tr(style="background-color: #FFFFFF")
            td #[strong Plataformas de publicación de biodiversidad]
            td(colspan="3") Facilitan la divulgación e intercambio de datos estandarizados entre instituciones científicas. En Colombia se destaca el SiB Colombia, que permite publicar conjuntos de datos sobre biodiversidad 
          
    .titulo-con-imagen.mb-5.z-2(data-aos="fade-right")
      .titulo-con-imagen__fondo
        img.titulo-con-imagen__imagen(src="@/assets/curso/common/title-icon.png")
        h3.titulo-con-imagen__texto Estándares de información sobre biodiversidad 

    p Los estándares de biodiversidad son conjuntos de términos, estructuras y reglas técnicas que permiten registrar, organizar e intercambiar información científica mediante criterios comunes. Su aplicación facilita que distintas instituciones comprendan e integren los datos, aun cuando utilicen herramientas informáticas diferentes. 

    .bg-botones.mb-4.z-2(data-aos="fade-up")
      .row.justify-content-center.align-items-center
        .col-lg
          .p-4
            p.mb-0(data-aos="fade-up") Estos estándares contribuyen a mantener la coherencia de los registros y favorecen la publicación de información en sistemas nacionales e internacionales. Para facilitar la organización y el intercambio de información entre colecciones biológicas, es necesario aplicar criterios técnicos comunes que garanticen la uniformidad, compatibilidad y confiabilidad de los registros. A continuación, se presentan los principales estándares utilizados en la gestión de datos sobre biodiversidad. 
        .col-lg-auto
          figure
            img(src='@/assets/curso/tema2/11.png', alt='')

    .titulo-sexto.color-acento-contenido.mb-4
      h5 Tabla 4.
      span Estándares utilizados en la gestión de datos sobre biodiversidad.
    .tabla-a.color-acento-botones.tabla-a--text-left.mb-5
      table
        thead
          tr(style="background-color: #FFF5EB")
            th Estándar
            th(colspan="3") Descripción y aplicación 
        tbody
          tr(style="background-color: #FFFFFF")
            td #[strong #[em Darwin Core (DwC)]]
            td(colspan="3") Estándar internacional que establece términos comunes para describir registros de biodiversidad, incluyendo organismos, identificación taxonómica, eventos de colecta y ubicación geográfica. Facilita el intercambio de datos entre colecciones y plataformas científicas. 
          tr(style="background-color: #FFFFFF")
            td #[strong #[em Ecological Metadata Language (EML)]]
            td(colspan="3") Estándar utilizado para documentar los metadatos de conjuntos de información científica. Permite describir su origen, responsables, metodología, cobertura y condiciones de utilización. 
          tr(style="background-color: #FFFFFF")
            td #[strong #[em Plinian Core]]
            td(colspan="3") Estándar orientado a organizar y compartir información descriptiva sobre especies, incluyendo características biológicas, distribución y otros aspectos relevantes para su conocimiento. 
    
    .row.justify-content-center
      .col-lg-10
        .cajon.color-acento-contenido.p-4
          p.mb-0 El Sistema de Información sobre Biodiversidad de Colombia (SiB Colombia) promueve estos tres estándares para estructurar, documentar e intercambiar información científica 

    separador
    #t_2_3.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 2.3 Administración de inventarios y trazabilidad de movimientos, consultas y préstamos 

    img(data-aos="fade-up")(src="@/assets/curso/tema2/12.png", alt="")
    .row.justify-content-center.z-2
      .col-lg-10.p-4(data-aos="fade-down")
        div.banner-text.shadow
          p.mb-0 La adecuada gestión de las colecciones biológicas requiere establecer mecanismos de control que permitan mantener información actualizada sobre los especímenes y garantizar su disponibilidad, integridad y seguridad. Para ello, es fundamental aplicar procedimientos organizados que faciliten la identificación de responsables, la verificación de registros y el seguimiento de las actividades realizadas con los ejemplares. Estas acciones contribuyen a prevenir pérdidas, evitar inconsistencias en la documentación y fortalecer la conservación del patrimonio biológico bajo custodia institucional. 

    .titulo-con-imagen.mb-5.z-2(data-aos="fade-right")
      .titulo-con-imagen__fondo
        img.titulo-con-imagen__imagen(src="@/assets/curso/common/title-icon.png")
        h3.titulo-con-imagen__texto Administración de inventarios y trazabilidad de movimientos 

    .row.justify-content-center.align-items-center.mb-4.mb-lg-5
      .col-sm-6.col-lg-3
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/tema2/13.png", alt="" data-aos="zoom-in-down")
      .col-lg-9
        p.mb-0 La administración de inventarios es el conjunto de procedimientos técnicos y administrativos que permiten registrar, organizar, controlar y actualizar la información relacionada con los especímenes que conforman una colección biológica. Su propósito es garantizar que cada ejemplar se encuentre correctamente identificado, localizado y documentado, facilitando su consulta, seguimiento y conservación. Este proceso permite conocer la cantidad de especímenes disponibles, su ubicación dentro de las instalaciones, el estado de conservación y las posibles novedades que se presenten durante su almacenamiento. Asimismo, facilita la verificación de la correspondencia entre los registros documentales y los ejemplares físicos, contribuyendo a prevenir pérdidas, duplicidades, errores de identificación y movimientos no autorizados. 

    p.mb-4 Para desarrollar una administración eficiente, las instituciones deben establecer procedimientos de control, utilizar herramientas de registro y realizar verificaciones periódicas que permitan mantener la información actualizada y confiable. 

    .row.justify-content-center.mb-3.custom-hover-card
      .col-xl-4.col-lg-6.col-md-9.col-11.mb-4
        .crd_hover_txt(data-aos="flip-left").tarjeta
          .crd_hover_txt--img
            figure
              img(src="@/assets/curso/tema2/14.png", alt="alt")
          .crd_hover_txt--body.pt-3
            h5.mb-3.text-center Identificación del espécimen 
            p.mb-0 Verificar que cada ejemplar cuente con un código único de catálogo que permita diferenciarlo de los demás y relacionarlo con la información registrada en el sistema institucional. 
      .col-xl-4.col-lg-6.col-md-9.col-11.mb-4
        .crd_hover_txt(data-aos="flip-left").tarjeta
          .crd_hover_txt--img
            figure
              img(src="@/assets/curso/tema2/15.png", alt="alt")
          .crd_hover_txt--body.pt-3
            h5.mb-3.text-center Registro y control de existencias
            p.mb-0 Mantener información actualizada sobre la cantidad de ejemplares, lotes y unidades de almacenamiento que integran la colección, considerando sus características y clasificación taxonómica. Realizar verificaciones periódicas entre el inventario documental y los ejemplares disponibles para identificar diferencias o inconsistencias. 
      .col-xl-4.col-lg-6.col-md-9.col-11.mb-4
        .crd_hover_txt(data-aos="flip-left").tarjeta
          .crd_hover_txt--img
            figure
              img(src="@/assets/curso/tema2/16.png", alt="alt")
          .crd_hover_txt--body.pt-3
            h5.mb-3.text-center Ubicación física
            p.mb-0 Registrar el lugar donde se encuentra almacenado cada espécimen, incluyendo sala, gabinete, estante, cajón o recipiente, según la organización institucional. Mantener actualizada esta información para facilitar su localización y consulta. 
      .col-xl-4.col-lg-6.col-md-9.col-11.mb-4.mb-xl-0
        .crd_hover_txt(data-aos="flip-left").tarjeta
          .crd_hover_txt--img
            figure
              img(src="@/assets/curso/tema2/17.png", alt="alt")
          .crd_hover_txt--body.pt-3
            h5.mb-3.text-center Estado de conservación
            p.mb-0 Documentar las condiciones físicas del ejemplar y las alteraciones identificadas durante las revisiones, con el propósito de facilitar su seguimiento, detectar posibles deterioros y determinar necesidades de atención o conservación preventiva. 
      .col-xl-4.col-lg-6.col-md-9.col-11.mb-4.mb-xl-0
        .crd_hover_txt(data-aos="flip-left").tarjeta
          .crd_hover_txt--img
            figure
              img(src="@/assets/curso/tema2/18.png", alt="alt")
          .crd_hover_txt--body.pt-3
            h5.mb-3.text-center Control de movimientos y trazabilidad
            p.mb-0 Registrar los cambios de ubicación, traslados internos y salidas autorizadas, indicando fechas, responsables, destinos y motivos del movimiento. Esta información permite mantener el historial y seguimiento de cada espécimen. 
      .col-xl-4.col-lg-6.col-md-9.col-11.mb-4.mb-xl-0
        .crd_hover_txt(data-aos="flip-left").tarjeta
          .crd_hover_txt--img
            figure
              img(src="@/assets/curso/tema2/19.png", alt="alt")
          .crd_hover_txt--body.pt-2.pt-sm-3
            h5.mb-3.text-center Actualización y responsables del inventario
            p.mb-0 Incorporar oportunamente los cambios relacionados con la identificación, ubicación, estado o situación administrativa de los especímenes, conservando el historial de modificaciones. Identificar al personal autorizado para registrar, verificar y actualizar la información, estableciendo responsabilidades claras. 

    p.mb-4 Una administración adecuada de inventarios permite conocer qué especímenes integran la colección, dónde se encuentran y cuál es su situación actual. Esto fortalece el control institucional, facilita las actividades de investigación y contribuye a la conservación del patrimonio biológico. 

    .titulo-con-imagen.mb-5.z-2(data-aos="fade-right")
      .titulo-con-imagen__fondo
        img.titulo-con-imagen__imagen(src="@/assets/curso/common/title-icon.png")
        h3.titulo-con-imagen__texto Consultas y préstamos de especímenes biológicos 

    .bloque-texto-g.bloque-texto-g--inverso.color-acento-contenido.p-3.p-sm-4.p-md-5.mb-5
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema2/20.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 Las consultas y los préstamos de especímenes biológicos son procedimientos mediante los cuales se facilita el acceso a los ejemplares de una colección para desarrollar actividades científicas, académicas y de investigación. Ambos requieren mecanismos de autorización, registro y seguimiento que permitan garantizar la integridad del material, mantener su trazabilidad y verificar el cumplimiento de las condiciones establecidas por la institución responsable. Aunque comparten la finalidad de facilitar el aprovechamiento científico de las colecciones, presentan diferencias relacionadas con el lugar de utilización, el tiempo de acceso y las responsabilidades asociadas al manejo de los ejemplares. 

    p.mb-4 El acceso a los especímenes biológicos requiere establecer condiciones que garanticen su adecuada utilización y protección durante las actividades científicas y académicas. A continuación, se presentan las principales características que diferencian estos procedimientos. 

    .row.justify-content-center.align-items-center.mb-4.mb-lg-5
      .col-lg-6.mb-4.mb-lg-0
        .bg-primario-p5.p-4.rounded-4
          .row.justify-content-center.align-items-center
            .col-lg-3
              figure
                img.imgw-125.mb-4.mb-lg-0(src="@/assets/curso/tema2/21.png", alt="alt")
            .col-lg-9
              h5.mb-2 Consultas de especímenes	
              p.mb-0 Permiten examinar ejemplares, etiquetas, fotografías y registros científicos dentro de las instalaciones de la colección o mediante herramientas digitales. Generalmente se realizan con autorización institucional y bajo condiciones de acceso y manipulación previamente establecidas.
      .col-lg-6
        .bg-primario-p5.p-4.rounded-4
          .row.justify-content-center.align-items-center
            .col-lg-3
              figure
                img.imgw-125.mb-4.mb-lg-0(src="@/assets/curso/tema2/22.png", alt="alt")
            .col-lg-9
              h5.mb-2 Préstamos de especímenes
              p.mb-0 Corresponden a la entrega temporal y autorizada de ejemplares a investigadores o instituciones para desarrollar actividades científicas específicas. Requieren documentar los materiales entregados, las condiciones de conservación, los responsables, los plazos y los compromisos de devolución.

    p.mb-5 Para garantizar la integridad y trazabilidad de los especímenes, es necesario aplicar criterios técnicos que permitan supervisar su utilización y mantener registros confiables. A continuación, se presentan los aspectos fundamentales para su adecuado control y seguimiento.

    .titulo-sexto.color-acento-contenido.mb-4
      h5 Tabla 5.
      span Aspectos para control y seguimiento
    .tabla-a.color-acento-botones.tabla-a--text-left.mb-5
      table
        thead
          tr(style="background-color: #FFF5EB")
            th Aspecto
            th(colspan="3") Descripción
        tbody
          tr(style="background-color: #FFFFFF")
            td #[strong Solicitud y autorización]
            td(colspan="3") Verificar el propósito de la consulta o préstamo, la identificación del solicitante y el cumplimiento de los requisitos institucionales antes de permitir el acceso al material. 
          tr(style="background-color: #FFFFFF")
            td #[strong Identificación de especímenes]
            td(colspan="3") Registrar los códigos de catálogo y las características de los ejemplares solicitados para garantizar su correcta identificación durante el procedimiento. 
          tr(style="background-color: #FFFFFF")
            td #[strong Registro de responsables]
            td(colspan="3") Documentar los datos de las personas e instituciones que solicitan, autorizan, reciben o supervisan la utilización de los especímenes. 
          tr(style="background-color: #FFFFFF")
            td #[strong Condiciones de manipulación]
            td(colspan="3") Establecer las medidas de seguridad y conservación que deben aplicarse durante la revisión, el traslado o la utilización del material biológico. 
          tr(style="background-color: #FFFFFF")
            td #[strong Plazos y condiciones de devolución]
            td(colspan="3") Definir las fechas de entrega y devolución, así como las obligaciones relacionadas con la integridad y el cuidado de los especímenes prestados. 
          tr(style="background-color: #FFFFFF")
            td #[strong Seguimiento del material]
            td(colspan="3") Registrar los movimientos, las novedades y las condiciones de los ejemplares durante el periodo autorizado, manteniendo actualizado su historial. 
          tr(style="background-color: #FFFFFF")
            td #[strong Verificación de devolución]
            td(colspan="3") Comprobar que los especímenes regresen en las condiciones acordadas, revisar su identificación y documentar cualquier alteración o novedad presentada. 
          tr(style="background-color: #FFFFFF")
            td #[strong Actualización de registros]
            td(colspan="3") Incorporar la información de las consultas, los préstamos y las devoluciones en el sistema institucional para conservar la trazabilidad del material. 
 
    p.mb-5 El control de consultas y préstamos permite conocer quién accede a los especímenes, con qué finalidad, durante cuánto tiempo y en qué condiciones. De esta manera, se fortalece la administración de los inventarios y se contribuye a la protección del patrimonio biológico bajo custodia institucional. 

    .row.justify-content-center.mb-5
      .col-lg-10
        .bg-grad-sec-cont.mb-4.mb-lg-0.rounded-4
          .row.justify-content-center.align-items-center
            .col-sm-4.col-lg-3.d-none.d-lg-block
              figure
                img.imgw-190(src='@/assets/curso/tema2/23.png', alt='')
            .col-lg-8
              .py-4
                p.mb-0 #[strong Nota técnica]: los préstamos no implican transferencia de propiedad. Su autorización debe considerar las políticas institucionales, la naturaleza del material, las restricciones legales aplicables y los compromisos establecidos entre las partes. 

    .row.justify-content-center.mb-4.align-items-center.z-2
      .col-lg-10
        .bg-audio.rounded-4.p-4.py-xl-0
          .row.align-items-center.justify-content-center
            .col-sm-8.col-lg-8.p-4
              h5 ¿Sabías qué?
              p A continuación, se invita a ir al siguiente pódcast: 
              TarjetaAudio.mb-3(
                texto="Misión Médica: cuidar la vida también exige protección"
                tiempo
                :audio="require_src('@/assets/curso/podcast/podcast1.mp3')"
                @audio-hover="mostrarIndicadorTarjetaAudio = true")
            .col-8.col-sm-4
              figure
                img.mb-4.mb-sm-0(src="@/assets/curso/common/mic.png", alt="")












</template>

<script>
export default {
  name: 'Tema2',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
