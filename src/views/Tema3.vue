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
      h2 3.1 Condiciones de almacenamiento 
    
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
                p.mb-0 Mide la temperatura del ambiente. Permite controlar las condiciones térmicasen salas y gabinetes de conservación.
              .col-lg-4
                figure
                  img.imgwh(src='@/assets/curso/tema3/12.png', alt='')
          .tarjeta.bg-primario-p10.p-4.py-5(titulo="Higrómetro")
            .row.justify-content-center.align-items-center
              .col-lg-7
                p.mb-0 Mide la humedad relativadel aire.Ayuda a detectarcondiciones que favorecenhongos, desecación odeformaciones.
              .col-lg-4
                figure
                  img.imgwh(src='@/assets/curso/tema3/13.png', alt='')
          .tarjeta.bg-primario-p10.p-4.py-5(titulo="Termohigrómetro")
            .row.justify-content-center.align-items-center
              .col-lg-7
                p.mb-0 Registra temperatura yhumedad relativaen un mismo equipo.Facilita inspeccionesperiódicas.
              .col-lg-4
                figure
                  img.imgwh(src='@/assets/curso/tema3/14.png', alt='')
          .tarjeta.bg-primario-p10.p-4.py-5(titulo="Registrador de datos")
            .row.justify-content-center.align-items-center
              .col-lg-7
                p.mb-0 Almacena medicionesautomáticas a intervalosprogramados.Permite analizarfluctuaciones y tendencias.
              .col-lg-4
                figure
                  img.imgwh(src='@/assets/curso/tema3/15.png', alt='')
          .tarjeta.bg-primario-p10.p-4.py-5(titulo="Luxómetro")
            .row.justify-content-center.align-items-center
              .col-lg-7
                p.mb-0 Mide la intensidad de la luz.Se utiliza para evaluarla iluminación sobrelos especímenes.
              .col-lg-4
                figure
                  img.imgwh(src='@/assets/curso/tema3/16.png', alt='')
          .tarjeta.bg-primario-p10.p-4.py-5(titulo="Medidor UV")
            .row.justify-content-center.align-items-center
              .col-lg-7
                p.mb-0 Mide la radiaciónultravioleta.Ayuda a controlar fuentesde luz dañinas paramateriales sensibles.
              .col-lg-4
                figure
                  img.imgwh(src='@/assets/curso/tema3/17.png', alt='')
          .tarjeta.bg-primario-p10.p-4.py-5(titulo="Medidor de calidad del aire")
            .row.justify-content-center.align-items-center
              .col-lg-7
                p.mb-0 Evalúa partículas ocontaminantesen el ambiente.Contribuye al seguimientodel entorno.
              .col-lg-4
                figure
                  img.imgwh(src='@/assets/curso/tema3/18.png', alt='')
          .tarjeta.bg-primario-p10.p-4.py-5(titulo="Anemómetro")
            .row.justify-content-center.align-items-center
              .col-lg-7
                p.mb-0 Mide la velocidad del aire.Permite evaluar lacirculación dentro delas instalaciones.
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
