<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 3
      h1 Monitoreo de las condiciones de conservación de colecciones biológicas

    img(data-aos="fade-up", src="@/assets/curso/tema3/1.png", alt="")
    .row.justify-content-center.z-2
      .col-lg-10.p-4(data-aos="fade-down")
        div.banner-text.shadow
          p.mb-0 La conservación de las colecciones biológicas requiere una atención permanente que permita mantener la integridad de los especímenes y preservar su valor científico a lo largo del tiempo. Para ello, es fundamental desarrollar actividades de seguimiento que faciliten el reconocimiento oportuno de situaciones que puedan comprometer su estabilidad, considerando las particularidades de los ejemplares y los requerimientos técnicos establecidos por cada institución. Estas acciones contribuyen a prevenir el deterioro, fortalecer la gestión de las colecciones y garantizar que el material biológico permanezca disponible para futuras investigaciones, consultas y actividades académicas. 
    
    separador
    #t_3_1.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 3.1 Variables ambientales, instrumentos y técnicas de medición
    
    .bloque-texto-g.color-terciario.p-3.p-sm-4.p-md-5.mb-5
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema3/2.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 El adecuado cuidado de las colecciones biológicas requiere mantener condiciones estables que favorezcan la integridad de los especímenes y reduzcan los riesgos de deterioro a lo largo del tiempo. Para lograrlo, es fundamental desarrollar actividades de seguimiento y control que permitan reconocer oportunamente posibles variaciones, evaluar su impacto sobre los ejemplares y tomar decisiones acordes con los requerimientos técnicos de conservación. Estas acciones contribuyen a preservar la calidad del material biológico, fortalecer la gestión preventiva y garantizar su disponibilidad para futuras investigaciones y actividades académicas.

    .titulo-con-imagen.mb-5.z-2(data-aos="fade-right")
      .titulo-con-imagen__fondo
        img.titulo-con-imagen__imagen(src="@/assets/curso/common/title-icon.png")
        h3.titulo-con-imagen__texto Variables ambientales

    .row.justify-content-center.align-items-center.mb-4.z-2
      .col-lg-8
        p Son las condiciones físicas y químicas del entorno que pueden influir en la estabilidad, integridad y conservación de los especímenes biológicos durante su almacenamiento. Su seguimiento permite identificar cambios que favorezcan el deterioro del material, afecten sus características originales o comprometan su utilidad científica. 
        p En las colecciones biológicas, estas condiciones deben evaluarse considerando las características de los ejemplares, los métodos de preservación utilizados y las particularidades de las instalaciones. Por ejemplo, los especímenes conservados en líquidos, los materiales botánicos deshidratados y los ejemplares entomológicos pueden presentar diferentes necesidades de control ambiental.
        .bg-grad-sec-cont.p-4.py-3.rounded-4.mb-4.mb-lg-0
          p.mb-0 El monitoreo periódico facilita la detección de situaciones que requieren atención, permite verificar la eficacia de las medidas de conservación y proporciona información para establecer acciones preventivas o correctivas. Por esta razón, no existe un único rango ambiental aplicable a todas las colecciones, ya que los parámetros adecuados dependen de la naturaleza del material y de los procedimientos técnicos institucionales. 
      .col-sm-8.col-lg-4
        figure
          img(data-aos="fade-down-right", src="@/assets/curso/tema3/3.png", alt="")

    .row.justify-content-center.align-items-center.mb-4.mb-lg-5.z-2
      .col-lg-1.d-none.d-lg-block
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/tema3/43.png", alt="" data-aos="zoom-in-down")
      .col-lg-11
        p.mb-0 Las condiciones ambientales pueden afectar de manera diferente a cada tipo de colección. Por ello, es importante identificar las variables que requieren seguimiento y reconocer sus posibles efectos sobre la conservación de los ejemplares. 

    .tarjeta--container.row.mb-4
      .col-md.tarjeta.bg-primario-p5.p-4.p-xl-5
        .row.justify-content-center.mb-4
          .col-6
            figure
              img.imgw-128(src='@/assets/curso/tema3/4.png')          
        h4.text-center Temperatura
        p.mb-0.text-center Corresponde al grado de calor o frío presente en el área de almacenamiento. Las temperaturas elevadas pueden acelerar los procesos de deterioro químico y favorecer la evaporación de líquidos conservantes, mientras que las variaciones bruscas pueden afectar la estabilidad de los materiales. 
      .col-md.tarjeta.bg-secundario-s5.p-4.p-xl-5
        .row.justify-content-center.mb-4
          .col-6
            figure
              img.imgw-128(src='@/assets/curso/tema3/5.png')          
        h4.text-center Humedad relativa
        p.mb-0.text-center Indica la cantidad de vapor de agua presente en el aire en relación con la cantidad máxima que podría contener a una temperatura determinada. Los niveles elevados favorecen el crecimiento de hongos, mientras que los niveles demasiado bajos pueden provocar desecación, fragilidad y deformaciones en materiales orgánicos. 
      
      .col-md.tarjeta.bg-botones-a5.p-4.p-xl-5
        .row.justify-content-center.mb-4
          .col-6
            figure
              img.imgw-128(src='@/assets/curso/tema3/6.png')          
        h4.text-center Iluminación
        p.mb-0.text-center Comprende la exposición de los ejemplares a fuentes de luz natural o artificial. La iluminación excesiva o prolongada puede producir decoloración y alteraciones en materiales sensibles, especialmente especímenes vegetales, insectos, plumas y tejidos preservados. 

    .tarjeta--container.row.mb-5
      .col-md.tarjeta.bg-contenido-a5.p-4.p-xl-5
        .row.justify-content-center.mb-4
          .col-6
            figure
              img.imgw-128(src='@/assets/curso/tema3/7.png')          
        h4.text-center Radiación ultravioleta (UV) 
        p.mb-0.text-center Es una forma de radiación presente en la luz solar y en determinadas fuentes artificiales. Su exposición puede acelerar el deterioro de pigmentos y materiales orgánicos, por lo que es necesario controlar las fuentes de radiación y el tiempo de exposición. 
      .col-md.tarjeta.bg-terciario-t5.p-4.p-xl-5
        .row.justify-content-center.mb-4
          .col-6
            figure
              img.imgw-128(src='@/assets/curso/tema3/8.png')          
        h4.text-center Calidad del aire
        p.mb-0.text-center Se relaciona con la presencia de partículas suspendidas, polvo, gases y otros contaminantes. Estos agentes pueden acumularse sobre los ejemplares, producir alteraciones químicas y afectar los materiales de almacenamiento, las etiquetas y los soportes documentales. 
      
      .col-md.tarjeta.bg-primario-p5.p-4.p-xl-5
        .row.justify-content-center.mb-4
          .col-6
            figure
              img.imgw-128(src='@/assets/curso/tema3/9.png')          
        h4.text-center Circulación del aire
        p.mb-0.text-center Hace referencia al movimiento y renovación del aire en las áreas de conservación. Una circulación inadecuada puede favorecer la acumulación localizada de humedad y contaminantes, mientras que las corrientes excesivas pueden transportar polvo hacia los especímenes expuestos. 

    .row.justify-content-center.mb-5
      .col-lg-10
        .cajon.color-acento-contenido.p-4
          p.mb-0 Los valores aceptables de temperatura, humedad e iluminación deben establecerse según el tipo de espécimen, su método de conservación y las condiciones institucionales. El monitoreo debe priorizar tanto los valores registrados como sus fluctuaciones a lo largo del tiempo. 

    .titulo-con-imagen.mb-5.z-2(data-aos="fade-right")
      .titulo-con-imagen__fondo
        img.titulo-con-imagen__imagen(src="@/assets/curso/common/title-icon.png")
        h3.titulo-con-imagen__texto Instrumentos y técnicas de medición

    .bg-botones.mb-4.z-2(data-aos="fade-up")
      .row.justify-content-center.align-items-center
        .col-lg
          .p-4
            p.mb-0(data-aos="fade-up") Los instrumentos de medición son equipos y dispositivos utilizados para evaluar las condiciones ambientales de los espacios donde se almacenan los especímenes biológicos. Su aplicación permite obtener datos sobre las variaciones del entorno, identificar situaciones que puedan afectar la estabilidad de los ejemplares y verificar el cumplimiento de los parámetros de conservación establecidos por cada institución. Los equipos utilizados dependen de las características de la colección y de las condiciones ambientales que requieren seguimiento. A continuación, se presentan los instrumentos más representativos y sus aplicaciones. 
        .col-lg-auto
          figure
            img(src='@/assets/curso/tema3/10.png', alt='')

    .row.justify-content-center.z-2.mb-5
      .col-xl-9
        TabsA.bg-primario-p20
          .tarjeta.bg-primario-p10.p-4.py-5(titulo="Termómetro")
            .row.justify-content-center.align-items-center
              .col-lg-7
                p.mb-0 Mide la temperatura del ambiente. Permite controlar las condiciones térmicas en salas y gabinetes de conservación.
              .col-lg-4
                figure
                  img.imgwh(src='@/assets/curso/tema3/12.png', alt='')
          .tarjeta.bg-primario-p10.p-4.py-5(titulo="Higrómetro")
            .row.justify-content-center.align-items-center
              .col-lg-7
                p.mb-0 Mide la humedad relativa del aire. Ayuda a detectar condiciones que favorezcan hongos, desecación o deformaciones.
              .col-lg-4
                figure
                  img.imgwh(src='@/assets/curso/tema3/13.png', alt='')
          .tarjeta.bg-primario-p10.p-4.py-5(titulo="Termohigrómetro")
            .row.justify-content-center.align-items-center
              .col-lg-7
                p.mb-0 Registra temperatura y humedad relativa en un mismo equipo. Facilita inspecciones periódicas.
              .col-lg-4
                figure
                  img.imgwh(src='@/assets/curso/tema3/14.png', alt='')
          .tarjeta.bg-primario-p10.p-4.py-5(titulo="Registrador de datos")
            .row.justify-content-center.align-items-center
              .col-lg-7
                p.mb-0 Almacena mediciones automáticas a intervalos programados. Permite analizar fluctuaciones y tendencias.
              .col-lg-4
                figure
                  img.imgwh(src='@/assets/curso/tema3/15.png', alt='')
          .tarjeta.bg-primario-p10.p-4.py-5(titulo="Luxómetro")
            .row.justify-content-center.align-items-center
              .col-lg-7
                p.mb-0 Mide la intensidad de la luz. Se utiliza para evaluar la iluminación sobre los especímenes.
              .col-lg-4
                figure
                  img.imgwh(src='@/assets/curso/tema3/16.png', alt='')
          .tarjeta.bg-primario-p10.p-4.py-5(titulo="Medidor UV")
            .row.justify-content-center.align-items-center
              .col-lg-7
                p.mb-0 Mide la radiación ultravioleta. Ayuda a controlar fuentes de luz dañinas para materiales sensibles.
              .col-lg-4
                figure
                  img.imgwh(src='@/assets/curso/tema3/17.png', alt='')
          .tarjeta.bg-primario-p10.p-4.py-5(titulo="Medidor de calidad del aire")
            .row.justify-content-center.align-items-center
              .col-lg-7
                p.mb-0 Evalúa partículas o contaminantes en el ambiente. Contribuye al seguimiento del entorno.
              .col-lg-4
                figure
                  img.imgwh(src='@/assets/curso/tema3/18.png', alt='')
          .tarjeta.bg-primario-p10.p-4.py-5(titulo="Anemómetro")
            .row.justify-content-center.align-items-center
              .col-lg-7
                p.mb-0 Mide la velocidad del aire. Permite evaluar la circulación dentro de las instalaciones.
              .col-lg-4
                figure
                  img.imgwh(src='@/assets/curso/tema3/19.png', alt='')
      .col-lg-3.d-none.d-xl-block
        figure
          img(src="@/assets/curso/tema3/11.png", alt="" data-aos="zoom-in-down")

    .row.justify-content-center.align-items-center.mb-4
      .col-lg-1.d-none.d-xl-block
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/tema3/20.svg", alt="" data-aos="zoom-in-down")
      .col-xl-11
        p.mb-0 Las técnicas de medición corresponden a los procedimientos empleados para obtener, registrar e interpretar la información proporcionada por estos instrumentos. Su correcta aplicación requiere seleccionar equipos adecuados, establecer puntos de seguimiento, definir frecuencias de registro y verificar periódicamente la confiabilidad de los resultados. 
    
    p.mb-5 Las técnicas permiten obtener información ambiental mediante procedimientos organizados y verificables. Su selección depende de las características de los equipos, las condiciones del espacio y los requerimientos técnicos de conservación. 

    .row.justify-content-center.align-items-center.z-2
      .col-lg-10
        .titulo-sexto.color-acento-contenido.mb-4
          h5 Figura 2.
          span Técnicas de medición
        img.d-sm-none(data-aos="fade-up", src="@/assets/curso/tema3/22.png", alt="La figura presenta los procedimientos utilizados para evaluar y controlar las condiciones ambientales en las colecciones biológicas. Mediante imágenes de equipos, registros y herramientas de seguimiento, se muestra cómo la recopilación organizada de información permite reconocer variaciones, comprobar la confiabilidad de los resultados y evaluar la estabilidad del entorno.")
        img.d-none.d-sm-block(data-aos="fade-up", src="@/assets/curso/tema3/21.png", alt="La figura presenta los procedimientos utilizados para evaluar y controlar las condiciones ambientales en las colecciones biológicas. Mediante imágenes de equipos, registros y herramientas de seguimiento, se muestra cómo la recopilación organizada de información permite reconocer variaciones, comprobar la confiabilidad de los resultados y evaluar la estabilidad del entorno.")

    separador
    #t_3_2.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 3.2 Procedimientos y frecuencias de inspección de especímenes y áreas de almacenamiento

    .bloque-texto-g.color-acento-contenido.p-3.p-sm-4.p-md-5.mb-5
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema3/23.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 La conservación adecuada de las colecciones biológicas requiere mantener un seguimiento organizado y constante que permita reconocer oportunamente situaciones que puedan comprometer la integridad de los ejemplares. Para ello, es fundamental establecer criterios técnicos que orienten las actividades de revisión, considerando las características de los especímenes, las condiciones de las instalaciones y los requerimientos institucionales. Estas acciones contribuyen a prevenir el deterioro, identificar posibles irregularidades y fortalecer la toma de decisiones para garantizar la protección, estabilidad y disponibilidad del material biológico a lo largo del tiempo. 

    .row.justify-content-center.align-items-center.mb-4.mb-lg-5.z-2
      .col-lg-9
        p Los procedimientos de inspección son actividades técnicas y sistemáticas que permiten evaluar periódicamente el estado de los especímenes biológicos y las condiciones de los espacios donde permanecen almacenados. Su finalidad es identificar oportunamente alteraciones, reconocer factores de riesgo y verificar que las condiciones de conservación respondan a los requerimientos establecidos por la institución.
        .bg-grad-sec-cont.p-4.py-3.rounded-4.mb-4.mb-lg-0
          p.mb-0 La inspección de especímenes permite reconocer cambios en sus características físicas y en sus condiciones de conservación, sin comprometer la integridad del material. Para desarrollarla, es necesario seguir una secuencia organizada que facilite la observación, la verificación y el registro de los hallazgos. 
      .col-sm-6.col-lg-3
        figure
          img(data-aos="fade-down-right", src="@/assets/curso/tema3/24.png", alt="")
    
    .row.justify-content-center.align-items-center.z-2.mb-5
      .col-lg-9
        .titulo-sexto.color-acento-contenido.mb-4
          h5 Figura 3.
          span Técnicas de medición
        img.d-sm-none(data-aos="fade-up", src="@/assets/curso/tema3/25-mob.svg", alt="La figura presenta un esquema circular que organiza, de manera secuencial, varias acciones de revisión aplicadas al material biológico conservado. En el centro se destaca el proceso general y, alrededor, se distribuyen etapas conectadas con flechas, acompañadas de íconos y ejemplos visuales.")
        img.d-none.d-sm-block(data-aos="fade-up", src="@/assets/curso/tema3/25.svg", alt="La figura presenta un esquema circular que organiza, de manera secuencial, varias acciones de revisión aplicadas al material biológico conservado. En el centro se destaca el proceso general y, alrededor, se distribuyen etapas conectadas con flechas, acompañadas de íconos y ejemplos visuales.")

    .row.justify-content-center.align-items-center.mb-4
      .col-lg-1.d-none.d-lg-block
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/tema3/26.png", alt="" data-aos="zoom-in-down")
      .col-lg-11
        p.mb-0 Por su parte, las frecuencias de inspección corresponden a los intervalos de tiempo definidos para desarrollar estas actividades. Su establecimiento depende del tipo de colección, las características de los ejemplares, los métodos de conservación utilizados, los antecedentes de deterioro y las condiciones particulares de las instalaciones. 
    p.mb-5 La periodicidad de las inspecciones debe establecerse considerando los riesgos identificados y las necesidades particulares de cada colección. Algunas actividades requieren verificaciones frecuentes, mientras que otras pueden programarse en intervalos más amplios. A continuación, se presenta una propuesta de frecuencias orientativas para organizar estas actividades. 

    .titulo-sexto.color-acento-contenido.mb-4
      h5 Tabla 6.
      span Frecuencias de inspección
    .tabla-a.color-acento-botones.tabla-a--text-left.mb-5
      table
        thead
          tr(style="background-color: #FFF5EB")
            th Frecuencia 
            th(colspan="3") Actividades de inspección
        tbody
          tr(style="background-color: #FFFFFF")
            td #[strong Diaria]
            td(colspan="3") Verificar las condiciones generales de las áreas utilizadas, revisar alertas de los equipos de monitoreo y reconocer situaciones evidentes que requieran atención inmediata. 
          tr(style="background-color: #FFFFFF")
            td #[strong Semanal]
            td(colspan="3") Revisar los registros ambientales, observar las condiciones de limpieza y examinar los puntos de control de plagas, cuando corresponda al programa institucional. 
          tr(style="background-color: #FFFFFF")
            td #[strong Mensual]
            td(colspan="3") Inspeccionar sectores seleccionados de almacenamiento, verificar el estado de gabinetes y recipientes y revisar especímenes particularmente vulnerables. 
          tr(style="background-color: #FFFFFF")
            td #[strong Trimestral]
            td(colspan="3") Realizar inspecciones más detalladas de grupos de especímenes priorizados, evaluar novedades registradas y revisar la evolución de las condiciones de conservación. 
          tr(style="background-color: #FFFFFF")
            td #[strong Semestral]
            td(colspan="3") Evaluar de manera más amplia las instalaciones, los muebles de almacenamiento y la eficacia de las medidas preventivas implementadas. 
          tr(style="background-color: #FFFFFF")
            td #[strong Anual]
            td(colspan="3") Desarrollar una evaluación integral de la colección, analizar los resultados acumulados y actualizar el programa de inspecciones según los riesgos detectados. 
          tr(style="background-color: #FFFFFF")
            td #[strong Extraordinaria]
            td(colspan="3") Inspeccionar inmediatamente después de filtraciones, fallas de climatización, evidencias de plagas, accidentes, movimientos importantes o cualquier situación que pueda comprometer la conservación. 

    separador
    #t_3_3.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 3.3 Identificación y registro de alteraciones físicas, químicas y biológicas

    img(data-aos="fade-up", src="@/assets/curso/tema3/27.png", alt="")
    .row.justify-content-center.z-2
      .col-lg-10.p-4(data-aos="fade-down")
        div.banner-text.shadow
          p.mb-0 El seguimiento de las colecciones biológicas requiere una observación cuidadosa y sistemática que permita reconocer oportunamente cualquier cambio que pueda comprometer la integridad y el valor científico de los especímenes. Para ello, es fundamental aplicar criterios técnicos que faciliten la evaluación de sus condiciones, la documentación de los hallazgos y el seguimiento de las novedades identificadas. Estas actividades contribuyen a prevenir el deterioro, fortalecer la trazabilidad de la información y orientar la toma de decisiones relacionadas con la conservación y protección del material biológico a lo largo del tiempo. 

    .row.justify-content-center.align-items-center.mb-4.mb-lg-5
      .col-sm-6.col-lg-3
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/tema3/28.png", alt="" data-aos="zoom-in-down")
      .col-lg-9
        p Durante el almacenamiento y la conservación de los especímenes biológicos pueden presentarse cambios en sus características originales, ocasionados por factores ambientales, manipulación inadecuada, deterioro de los materiales de preservación o actividad de organismos que comprometen su integridad. Ante estas situaciones, resulta fundamental reconocer oportunamente las modificaciones, describir sus características y documentar los hallazgos de manera organizada. Este conjunto de actividades permite mantener un seguimiento de las condiciones de los ejemplares, identificar posibles riesgos de deterioro y disponer de información confiable para orientar las decisiones relacionadas con su conservación. 
        .bg-grad-sec-cont.p-4.py-3.rounded-4.mb-4.mb-lg-0
          p.mb-0 En las colecciones biológicas, las alteraciones pueden clasificarse en físicas, químicas y biológicas, según las características del deterioro identificado. Esta clasificación es útil para organizar el seguimiento, aunque algunas alteraciones pueden presentarse simultáneamente o tener causas relacionadas.

    .titulo-con-imagen.mb-5.z-2(data-aos="fade-right")
      .titulo-con-imagen__fondo
        img.titulo-con-imagen__imagen(src="@/assets/curso/common/title-icon.png")
        h3.titulo-con-imagen__texto Alteraciones físicas

    p Las alteraciones físicas son modificaciones en la estructura, forma, dimensiones o integridad de los especímenes, generalmente asociadas con fuerzas mecánicas, manipulación, transporte, condiciones de almacenamiento inadecuadas o cambios ambientales. 

    p.mb-5 Pueden afectar ejemplares conservados en seco o en líquidos y comprometer su utilidad para determinadas investigaciones. 

    .titulo-con-imagen.mb-5.z-2(data-aos="fade-right")
      .titulo-con-imagen__fondo
        img.titulo-con-imagen__imagen(src="@/assets/curso/common/title-icon.png")
        h3.titulo-con-imagen__texto Principales alteraciones físicas

    .row.justify-content-center.mb-5
      .col-xl-4.col-lg-6.col-md-9.col-11.mb-4
        .crd_hover_txt(data-aos="flip-left").tarjeta
          .crd_hover_txt--img
            figure
              img(src="@/assets/curso/tema3/29.png", alt="alt")
          .crd_hover_txt--body
            h4.mb-3.text-center Fracturas 
            p.mb-0 Rupturas parciales o completas de estructuras del espécimen. Por ejemplo, la fractura de un hueso durante la manipulación de un ejemplar osteológico. 
      .col-xl-4.col-lg-6.col-md-9.col-11.mb-4
        .crd_hover_txt(data-aos="flip-left").tarjeta
          .crd_hover_txt--img
            figure
              img(src="@/assets/curso/tema3/30.png", alt="alt")
          .crd_hover_txt--body
            h4.mb-3.text-center Deformaciones 
            p.mb-0 Cambios en la forma o posición original de las estructuras. Por ejemplo, la curvatura de una hoja de herbario debido a condiciones inadecuadas de humedad. 
    
      .col-xl-4.col-lg-6.col-md-9.col-11.mb-4
        .crd_hover_txt(data-aos="flip-left").tarjeta
          .crd_hover_txt--img
            figure
              img(src="@/assets/curso/tema3/31.png", alt="alt")
          .crd_hover_txt--body
            h4.mb-3.text-center Desprendimientos 
            p.mb-0 Separación de partes del ejemplar o de sus elementos de soporte. Por ejemplo, el desprendimiento de una extremidad en un insecto preservado en seco. 

      .col-xl-4.col-lg-6.col-md-9.col-11.mb-4.mb-xl-0
        .crd_hover_txt(data-aos="flip-left").tarjeta
          .crd_hover_txt--img
            figure
              img(src="@/assets/curso/tema3/32.png", alt="alt")
          .crd_hover_txt--body
            h4.mb-3.text-center Pérdida de estructuras 
            p.mb-0 Ausencia de componentes anatómicos que anteriormente formaban parte del espécimen. Por ejemplo, la pérdida de plumas en un ejemplar ornitológico. 

      .col-xl-4.col-lg-6.col-md-9.col-11.mb-4.mb-xl-0
        .crd_hover_txt(data-aos="flip-left").tarjeta
          .crd_hover_txt--img
            figure
              img(src="@/assets/curso/tema3/33.png", alt="alt")
          .crd_hover_txt--body
            h4.mb-3.text-center Desgaste superficial 
            p.mb-0 Deterioro de la superficie por fricción, contacto o manipulación frecuente. Por ejemplo, la abrasión de escamas en un espécimen de reptil. 

      .col-xl-4.col-lg-6.col-md-9.col-11.mb-4.mb-xl-0
        .crd_hover_txt(data-aos="flip-left").tarjeta
          .crd_hover_txt--img
            figure
              img(src="@/assets/curso/tema3/34.png", alt="alt")
          .crd_hover_txt--body
            h4.mb-3.text-center Fragmentación 
            p.mb-0 Separación del material en varias partes debido a su fragilidad o deterioro. Por ejemplo, la fragmentación de una muestra botánica deshidratada. 

    .titulo-con-imagen.mb-5.z-2(data-aos="fade-right")
      .titulo-con-imagen__fondo
        img.titulo-con-imagen__imagen(src="@/assets/curso/common/title-icon.png")
        h3.titulo-con-imagen__texto Alteraciones químicas

    p Las alteraciones químicas corresponden a modificaciones en la composición o las propiedades de los materiales que integran los especímenes, sus medios de conservación o sus soportes. Pueden producirse por reacciones químicas, exposición a contaminantes, iluminación, condiciones ambientales inadecuadas o degradación de sustancias utilizadas en la preservación. 
    p.mb-5 Algunas de estas alteraciones se manifiestan mediante cambios visibles; sin embargo, otras requieren análisis especializados para confirmar sus causas. 

    SlyderF(columnas="col-lg-6 col-xl-4 mb-5")
      .tarjeta.bg-primario-p5.p-4.pt-5.bg-sistema-h
        .row.justify-content-center.mb-3
          .col-6
            img.imgw-100(src='@/assets/curso/tema3/35.png' alt='')
        h5.mb-2.text-center Decoloración 
        p.mb-0.text-center Pérdida o modificación de la coloración original por degradación de pigmentos u otros compuestos. Por ejemplo, el cambio progresivo de color en materiales botánicos expuestos a iluminación inadecuada. 
      .tarjeta.bg-primario-p5.p-4.pt-5.bg-sistema-h
        .row.justify-content-center.mb-3
          .col-6
            img.imgw-100(src='@/assets/curso/tema3/36.png' alt='')
        h5.mb-2.text-center Oxidación 
        p.mb-0.text-center Reacción química que puede modificar determinados componentes del material o sus soportes. Por ejemplo, la aparición de corrosión en alfileres metálicos utilizados para el montaje de insectos. 
      .tarjeta.bg-primario-p5.p-4.pt-5.bg-sistema-h
        .row.justify-content-center.mb-3
          .col-6
            img.imgw-100(src='@/assets/curso/tema3/37.png' alt='')
        h5.mb-2.text-center Degradación de conservantes 
        p.mb-0.text-center Modificaciones en la composición o eficacia de los líquidos empleados para preservar especímenes. Por ejemplo, cambios en la concentración de un conservante debido a evaporación o ingreso de agua. 
      .tarjeta.bg-primario-p5.p-4.pt-5.bg-sistema-h
        .row.justify-content-center.mb-3
          .col-6
            img.imgw-100(src='@/assets/curso/tema3/38.png' alt='')
        h5.mb-2.text-center Cambios de pH 
        p.mb-0.text-center Variaciones en la acidez o alcalinidad de determinados medios de conservación o materiales asociados. Pueden indicar procesos quíricos que requieren evaluación técnica. 
      .tarjeta.bg-primario-p5.p-4.pt-5.bg-sistema-h
        .row.justify-content-center.mb-3
          .col-6
            img.imgw-100(src='@/assets/curso/tema3/39.png' alt='')
        h5.mb-2.text-center Formación de precipitados 
        p.mb-0.text-center Aparición de partículas o depósitos sólidos en determinados líquidos de conservación debido a procesos químicos o incompatibilidades entre sustancias. Su naturaleza debe verificarse antes de establecer una causa. 
      .tarjeta.bg-primario-p5.p-4.pt-5.bg-sistema-h
        .row.justify-content-center.mb-3
          .col-6
            img.imgw-100(src='@/assets/curso/tema3/40.png' alt='')
        h5.mb-2.text-center Deterioro químico de soportes 
        p.mb-0.text-center Modificaciones de materiales utilizados para almacenar o documentar los especímenes. Por ejemplo, el amarillamiento y la fragilidad de papeles inadecuados para conservación prolongada. 
            
    .titulo-con-imagen.mb-5.z-2(data-aos="fade-right")
      .titulo-con-imagen__fondo
        img.titulo-con-imagen__imagen(src="@/assets/curso/common/title-icon.png")
        h3.titulo-con-imagen__texto Alteraciones biológicas 

    .row.justify-content-center.align-items-center.mb-4.mb-lg-5
      .col-sm-6.col-lg-3
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/tema3/41.png", alt="" data-aos="zoom-in-down")
      .col-lg-9
        p Las alteraciones biológicas son cambios o daños asociados con la actividad de organismos, como hongos, insectos, bacterias y otros agentes biológicos que pueden afectar los especímenes o los materiales utilizados para conservarlos. 
        p.mb-0 Su aparición depende de factores como la humedad, la disponibilidad de nutrientes, las características del material y las condiciones de almacenamiento. Estas alteraciones requieren especial atención porque, en determinadas circunstancias, pueden extenderse a otros ejemplares. 

    .titulo-con-imagen.mb-5.z-2(data-aos="fade-right")
      .titulo-con-imagen__fondo
        img.titulo-con-imagen__imagen(src="@/assets/curso/common/title-icon.png")
        h3.titulo-con-imagen__texto Principales alteraciones biológicas

    .row.justify-content-center.align-items-center.mb-4.mb-lg-5.z-2
      .col-lg-9
        AcordionA(tipo="b" clase-tarjeta="tarjeta bg-secundario-s5")
          div(titulo="Crecimiento de hongos")
            div
              p.mb-0 Presencia de colonias fúngicas sobre especímenes o materiales de almacenamiento. Por ejemplo, manchas de apariencia algodonosa en hojas de herbario expuestas a humedad elevada. 
          div(titulo="Infestación de insectos")
            div
              p.mb-0 Actividad de insectos que consumen o dañan materiales orgánicos. Por ejemplo, perforaciones producidas por insectos asociados al deterioro de especímenes preservados en seco. 
          div(titulo="Actividad bacteriana")
            div
              p.mb-0 Procesos de deterioro asociados con microorganismos bacterianos, especialmente cuando las condiciones de preservación resultan insuficientes. Su confirmación puede requerir análisis especializados. 
          div(titulo="Daños ocasionados por roedores")
            div
              p.mb-0 Alteraciones producidas por mordeduras, consumo de materiales o contaminación de unidades de almacenamiento. Por ejemplo, daños en cajas que contienen especímenes osteológicos. 
          div(titulo="Contaminación biológica de materiales")
            div
              p.mb-0 Presencia de organismos o residuos de origen biológico en recipientes, soportes o espacios de conservación que puedan comprometer la integridad de los ejemplares. 
          div(titulo="Deterioro por actividad de plagas")
            div
              p.mb-0 Pérdida progresiva de material asociada con organismos que encuentran condiciones favorables en la colección. Por ejemplo, daños en pieles, plumas o insectos preservados en seco. 
      .col-sm-6.col-lg-3.d-none.d-lg-block
        figure
          img(data-aos="fade-down-right", src="@/assets/curso/tema3/42.png", alt="")

    .row.justify-content-center.mb-5
      .col-lg-10
        .cajon.color-acento-contenido.p-4
          p.mb-0 Las orientaciones de conservación preventiva del Canadian Conservation Institute y del National Park Service destacan la importancia de reconocer los agentes de deterioro, documentar sus evidencias y mantener programas de inspección y control de plaga.


</template>

<script>
export default {
  name: 'Tema3',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
