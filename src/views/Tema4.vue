<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 4
      h1 Acciones preventivas y correctivas en colecciones biológicas 

    .bloque-texto-g.color-terciario.p-3.p-sm-4.p-md-5.mb-5
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema4/1.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 La protección y conservación de las colecciones biológicas requiere una gestión responsable y organizada que permita anticipar situaciones de riesgo y responder oportunamente ante condiciones que puedan comprometer la integridad de los especímenes. Para ello, es fundamental considerar los resultados del monitoreo, las características particulares del material y los requerimientos técnicos institucionales, con el propósito de orientar decisiones que favorezcan su estabilidad a largo plazo. Estas actividades contribuyen a reducir el deterioro, fortalecer la seguridad de las colecciones y preservar su valor científico, garantizando su disponibilidad para futuras investigaciones y actividades académicas. 

    separador
    
    #t_4_1.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 4.1 Evaluación de riesgos y selección de acciones preventivas y correctivas 

    .bg-botones.mb-4.z-2(data-aos="fade-up")
      .row.justify-content-center.align-items-center
        .col-lg
          .p-4
            p.mb-0(data-aos="fade-up") La conservación de las colecciones biológicas exige tomar decisiones oportunas y fundamentadas que permitan proteger la integridad de los especímenes frente a situaciones que puedan comprometer su estabilidad. Para ello, es necesario analizar la información obtenida durante las inspecciones y el monitoreo, considerando las características del material, las condiciones de almacenamiento y los requerimientos técnicos institucionales. Este análisis facilita la priorización de necesidades, el uso adecuado de los recursos y la implementación de medidas que contribuyan a reducir el deterioro y preservar el valor científico de los ejemplares a largo plazo. 
        .col-lg-auto
          figure
            img(src='@/assets/curso/tema4/2.png', alt='')
    
    .row.justify-content-center.align-items-center.mb-4.mb-lg-5
      .col-sm-6.col-lg-3.d-none.d-lg-block
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/tema4/3.png", alt="" data-aos="zoom-in-down")
      .col-lg-9
        p La evaluación de riesgos en colecciones biológicas es un proceso técnico que permite identificar, analizar y valorar las situaciones que pueden comprometer la integridad, estabilidad y conservación de los especímenes. Mediante este análisis se examinan las condiciones de almacenamiento, las características del material biológico y los resultados del monitoreo, con el propósito de determinar la probabilidad de que ocurra un evento desfavorable y las consecuencias que podría generar. 
        .bg-grad-sec-cont.p-4.py-3.mb-4.mb-lg-0.rounded-4
          .row.justify-content-center.align-items-center
            .col-sm-4.col-lg-2.col-xl-1.d-none.d-lg-block
              figure
                img.imgw-60(src='@/assets/curso/tema4/4.png', alt='')
            .col-lg-10.col-xl-11
              p.mb-0 La evaluación de riesgos permite reconocer las condiciones que pueden ocasionar daños en los especímenes y establecer su importancia para la conservación. Para desarrollarla, es necesario relacionar las amenazas identificadas con las características y vulnerabilidades de cada colección. 

    .row.justify-content-center.align-items-center.z-2.mb-5
      .col-lg-10
        .titulo-sexto.color-acento-contenido.mb-4
          h5 Figura 4.
          span Factores de riesgo en colecciones biológicas
        img.d-sm-none(data-aos="fade-up", src="@/assets/curso/tema4/5-mob.png", alt="La figura presenta distintos aspectos que pueden influir en el estado y manejo de materiales de una colección biológica. Mediante imágenes, íconos y breves textos explicativos, muestra situaciones relacionadas con las condiciones del entorno, el uso de materiales, la manipulación, el almacenamiento y el registro de información. Su contenido permite reconocer elementos clave que deben vigilarse para favorecer la conservación, el control y el seguimiento adecuado de los ejemplares. ")
        img.d-none.d-sm-block(data-aos="fade-up", src="@/assets/curso/tema4/5.png", alt="La figura presenta distintos aspectos que pueden influir en el estado y manejo de materiales de una colección biológica. Mediante imágenes, íconos y breves textos explicativos, muestra situaciones relacionadas con las condiciones del entorno, el uso de materiales, la manipulación, el almacenamiento y el registro de información. Su contenido permite reconocer elementos clave que deben vigilarse para favorecer la conservación, el control y el seguimiento adecuado de los ejemplares. ")

    p Por su parte, la selección de acciones preventivas y correctivas corresponde a la toma de decisiones orientada a reducir la posibilidad de deterioro o atender las alteraciones identificadas. Estas decisiones deben considerar la naturaleza de los ejemplares, la gravedad de los hallazgos, los recursos disponibles y los procedimientos técnicos establecidos por la institución. 
    p.mb-5 La selección de acciones debe responder a los resultados de la evaluación y a las necesidades de conservación identificadas. Es fundamental diferenciar las medidas destinadas a evitar posibles daños de aquellas orientadas a atender situaciones que ya se han presentado. 

    .titulo-sexto.color-acento-contenido.mb-4
      h5 Tabla 7.
      span Selección de acciones
    .tabla-a.color-acento-botones.tabla-a--text-left.mb-5
      table
        thead
          tr(style="background-color: #FFF5EB")
            th Tipo de acción 
            th(colspan="2") Descripción 
            th(colspan="2") Ejemplo de aplicación 
        tbody
          tr(style="background-color: #FFFFFF")
            td #[strong Acciones preventivas]
            td(colspan="2") Medidas planificadas para evitar o disminuir la probabilidad de deterioro, mediante el control de factores de riesgo y el mantenimiento de condiciones adecuadas. 
            td(colspan="2") Revisar periódicamente los cierres de los recipientes para prevenir pérdidas de líquidos conservantes. 
          tr(style="background-color: #FFFFFF")
            td #[strong Acciones correctivas]
            td(colspan="2") Medidas orientadas a eliminar las causas de una no conformidad o situación de deterioro detectada y evitar que vuelva a presentarse. Cuando existe daño en el espécimen, su tratamiento puede requerir una intervención especializada adicional. 
            td(colspan="2") Identificar y reparar la causa de una filtración detectada, evaluar los ejemplares expuestos y verificar que el problema no se repita. 

    .row.justify-content-center.align-items-center.mb-4.mb-lg-5.z-2
      .col-lg-9
        p Las acciones seleccionadas deben priorizar la conservación del espécimen y la eliminación o reducción de las causas del riesgo. Los tratamientos que impliquen sustancias químicas, modificaciones de medios conservantes o procedimientos especializados deben estar autorizados y ejecutarse por personal competente, de acuerdo con los protocolos institucionales. 
        p.mb-4.mb-lg-0 De esta manera, la evaluación de riesgos proporciona una base para tomar decisiones fundamentadas, mientras que la selección adecuada de acciones contribuye a prevenir nuevas alteraciones y atender oportunamente las condiciones que amenazan la integridad y el valor científico de las colecciones biológicas. 
      .col-sm-6.col-lg-3
        figure
          img(data-aos="fade-down-right", src="@/assets/curso/tema4/6.png", alt="")
    
    separador
    
    #t_4_2.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 4.2 Procedimientos de intervención y medidas de seguridad según requerimientos técnicos

    img(data-aos="fade-up")(src="@/assets/curso/tema4/7.png", alt="")
    .row.justify-content-center.z-2
      .col-lg-10.p-4(data-aos="fade-down")
        div.banner-text.shadow
          p.mb-0 La protección de los especímenes biológicos requiere desarrollar actividades cuidadosamente planificadas que respondan a las condiciones particulares de cada colección y a los hallazgos identificados durante su monitoreo. Para ello, es fundamental considerar las características del material, los recursos disponibles y las orientaciones institucionales, procurando minimizar cualquier situación que pueda generar daños adicionales. Estas actividades contribuyen a garantizar un manejo responsable de los ejemplares, proteger al personal involucrado y mantener condiciones adecuadas que favorezcan la integridad y conservación del patrimonio biológico a largo plazo. 

    .titulo-con-imagen.mb-5.z-2(data-aos="fade-right")
      .titulo-con-imagen__fondo
        img.titulo-con-imagen__imagen(src="@/assets/curso/common/title-icon.png")
        h3.titulo-con-imagen__texto Procedimientos de intervención

    .bloque-texto-g.bloque-texto-g--inverso.color-terciario.p-3.p-sm-4.p-md-5.mb-5
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema4/8.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 Son actividades técnicas planificadas que se realizan para atender situaciones que afectan o pueden comprometer la integridad de los especímenes, sus medios de conservación y las unidades de almacenamiento. Su aplicación responde a los hallazgos obtenidos durante las inspecciones, los registros de monitoreo y la evaluación de riesgos, considerando las características particulares del material biológico y los protocolos establecidos por la institución. 
    
    .row.justify-content-center.align-items-center.mb-4
      .col-lg-1.d-none.d-lg-block
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/tema4/9.svg", alt="" data-aos="zoom-in-down")
      .col-lg-11
        p.mb-0 Estas actividades buscan controlar las causas del deterioro, estabilizar las condiciones de conservación y evitar que las alteraciones se extiendan a otros ejemplares. Para ello, es fundamental determinar previamente la necesidad de intervenir, seleccionar el procedimiento más adecuado y establecer las responsabilidades del personal involucrado. 

    p.mb-4 No todas las alteraciones requieren una intervención directa sobre el espécimen. En determinadas situaciones, puede ser suficiente corregir las condiciones del entorno, mejorar los sistemas de almacenamiento o fortalecer el seguimiento de los ejemplares. 

    p.mb-5 Las intervenciones deben seleccionarse según la naturaleza de la alteración, la vulnerabilidad de los especímenes y las condiciones técnicas de conservación. 

    .titulo-sexto.color-acento-contenido.mb-4
      h5 Tabla 8.
      span Tipos de intervención
    .tabla-a.color-acento-botones.tabla-a--text-left.mb-5
      table
        thead
          tr(style="background-color: #FFF5EB")
            th Tipo de intervención 
            th(colspan="3") Descripción y ejemplo 
        tbody
          tr(style="background-color: #FFFFFF")
            td #[strong Estabilización ambiental]
            td(colspan="3") Ajustar las condiciones del espacio para reducir factores que puedan acelerar el deterioro. Por ejemplo, corregir fluctuaciones de humedad que afectan los ejemplares de un herbario. 
          tr(style="background-color: #FFFFFF")
            td #[strong Adecuación del almacenamiento]
            td(colspan="3") Modificar o reemplazar elementos de almacenamiento que representen un riesgo para los especímenes. Por ejemplo, sustituir una caja deteriorada por otra elaborada con materiales apropiados para conservación. 
          tr(style="background-color: #FFFFFF")
            td #[strong Atención de recipientes y medios de conservación]
            td(colspan="3") Evaluar y atender situaciones relacionadas con recipientes, cierres o sustancias preservantes. Por ejemplo, revisar un frasco que presenta pérdidas de líquido y determinar la intervención autorizada. 
          tr(style="background-color: #FFFFFF")
            td #[strong Control de agentes biológicos]
            td(colspan="3") Aplicar medidas institucionales orientadas a contener y controlar organismos que puedan deteriorar las colecciones. Por ejemplo, separar preventivamente una unidad con indicios de plagas para su evaluación especializada. 
          tr(style="background-color: #FFFFFF")
            td #[strong Estabilización de estructuras deterioradas]
            td(colspan="3") Adoptar medidas para evitar que fracturas, desprendimientos o deformaciones existentes ocasionen pérdidas adicionales. Por ejemplo, proporcionar un soporte adecuado a un espécimen osteológico frágil. 
          tr(style="background-color: #FFFFFF")
            td #[strong Recuperación de condiciones de organización]
            td(colspan="3") Corregir situaciones relacionadas con la ubicación, disposición o identificación de los materiales. Por ejemplo, reorganizar ejemplares que se encuentran almacenados bajo condiciones de presión inadecuadas. 
          tr(style="background-color: #FFFFFF")
            td #[strong Intervención documental]
            td(colspan="3") Corregir inconsistencias detectadas en los registros de identificación, ubicación o conservación, preservando la información original y el historial de modificaciones. Por ejemplo, actualizar la ubicación de un ejemplar después de verificar su código de catálogo. 

    .titulo-con-imagen.mb-5.z-2(data-aos="fade-right")
      .titulo-con-imagen__fondo
        img.titulo-con-imagen__imagen(src="@/assets/curso/common/title-icon.png")
        h3.titulo-con-imagen__texto Procedimiento general de intervención

    p.mb-5 La intervención debe desarrollarse mediante una secuencia organizada que permita actuar sobre los problemas identificados, reducir los riesgos y conservar evidencia de las actividades realizadas. 

    .row.justify-content-center.align-items-center
      .col-lg-9
        .row-table
          .row-table__line.bg-secundario-s10
            .row-table__img
              figure
                img(src="@/assets/curso/tema4/14.svg", alt="")
            h5.mb-1 Identificar la situación
            p.mb-0 Reconocer, con base en los registros, las condiciones que requieren atención.
          .row-table__line.bg-secundario-s5
            .row-table__img
              figure
                img(src="@/assets/curso/tema4/15.svg", alt="")
            h5.mb-1 Evaluar el estado del espécimen
            p.mb-0 Examinar sus características, conservación y nivel de deterioro.
          .row-table__line.bg-secundario-s10
            .row-table__img
              figure
                img(src="@/assets/curso/tema4/16.svg", alt="")
            h5.mb-1 Determinar la necesidad de intervención
            p.mb-0 Definir si se debe actuar sobre el ejemplar, el entorno o mantener seguimiento.
          .row-table__line.bg-secundario-s5
            .row-table__img
              figure
                img(src="@/assets/curso/tema4/17.svg", alt="")
            h5.mb-1 Seleccionar el procedimiento técnico
            p.mb-0 Elegir las medidas más adecuadas según el material y los protocolos institucionales.
          .row-table__line.bg-secundario-s10
            .row-table__img
              figure
                img(src="@/assets/curso/tema4/18.svg", alt="")
            h5.mb-1 Preparar los recursos necesarios
            p.mb-0 Disponer los instrumentos, materiales, equipos y espacios autorizados.
          .row-table__line.bg-secundario-s5
            .row-table__img
              figure
                img(src="@/assets/curso/tema4/19.svg", alt="")
            h5.mb-1 Ejecutar la intervención autorizada
            p.mb-0 Realizar las actividades planificadas, con supervisión y mínima manipulación.
          .row-table__line.bg-secundario-s10
            .row-table__img
              figure
                img(src="@/assets/curso/tema4/20.svg", alt="")
            h5.mb-1 Verificar las condiciones posteriores
            p.mb-0 Comprobar el resultado de la intervención y la estabilidad del espécimen.
          .row-table__line.bg-secundario-s5
            .row-table__img
              figure
                img(src="@/assets/curso/tema4/21.svg", alt="")
            h5.mb-1 Registrar y realizar seguimiento
            p.mb-0 Documentar la intervención y programar las verificaciones posteriores.
      .col-lg-3.d-none.d-lg-block
        figure
          img(data-aos="fade-down-right", src="@/assets/curso/tema4/10.png", alt="")
    
    separador
    #t_4_3.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 4.3 Evaluación de resultados, registro de novedades y actualización de planes de manejo

    .bg-grad-sec-cont.p-4.py-3.rounded-4.mb-5
        .row.justify-content-center.align-items-center
          .col-lg-1.d-none.d-lg-block
            figure
              img.imgw-60(src='@/assets/curso/tema4/11.png', alt='')
          .col-lg-11
            p.mb-0 Después de implementar acciones preventivas o correctivas en una colección biológica, es necesario comprobar si las medidas adoptadas permitieron atender las situaciones identificadas y mantener condiciones adecuadas para la conservación de los especímenes. Este seguimiento facilita reconocer los cambios presentados, documentar los hallazgos y establecer ajustes que contribuyan a mejorar la gestión del material biológico. 

    .titulo-con-imagen.mb-5.z-2(data-aos="fade-right")
      .titulo-con-imagen__fondo
        img.titulo-con-imagen__imagen(src="@/assets/curso/common/title-icon.png")
        h3.titulo-con-imagen__texto Evaluación de resultados

    p La evaluación de resultados es el proceso mediante el cual se verifica el efecto de las acciones implementadas sobre las condiciones de conservación de los especímenes biológicos. Permite determinar si las medidas aplicadas lograron controlar los factores de riesgo, corregir las situaciones identificadas y prevenir la aparición de nuevas alteraciones. 
    p.mb-5 Esta evaluación requiere comparar las condiciones anteriores y posteriores a la intervención, utilizando registros de inspección, mediciones ambientales, evidencias fotográficas y demás información disponible. 

    .titulo-con-imagen.mb-5.z-2(data-aos="fade-right")
      .titulo-con-imagen__fondo
        img.titulo-con-imagen__imagen(src="@/assets/curso/common/title-icon.png")
        h3.titulo-con-imagen__texto Principales criterios para evaluar los resultados 

    p.mb-5 Los criterios de evaluación permiten establecer si las intervenciones fueron apropiadas y si se requieren medidas complementarias. 

    .titulo-sexto.color-acento-contenido.mb-4
      h5 Tabla 9.
      span Criterios para evaluar resultados
    .tabla-a.color-acento-botones.tabla-a--text-left.mb-5
      table
        thead
          tr(style="background-color: #FFF5EB")
            th Criterio
            th(colspan="3") Descripción
        tbody
          tr(style="background-color: #FFFFFF")
            td #[strong Cumplimiento de las acciones]
            td(colspan="3") Verificar que las actividades programadas se hayan desarrollado conforme a los procedimientos y condiciones autorizadas. 
          tr(style="background-color: #FFFFFF")
            td #[strong Eficacia de la intervención]
            td(colspan="3") Determinar si las medidas implementadas permitieron controlar la situación identificada y reducir el riesgo de deterioro. 
          tr(style="background-color: #FFFFFF")
            td #[strong Estado de los especímenes]
            td(colspan="3") Comparar las condiciones físicas y de conservación de los ejemplares antes y después de la intervención, identificando posibles cambios. 
          tr(style="background-color: #FFFFFF")
            td #[strong Estabilidad de las condiciones]
            td(colspan="3") Comprobar que los factores ambientales y las condiciones de almacenamiento permanezcan dentro de los parámetros institucionales. 
          tr(style="background-color: #FFFFFF")
            td #[strong Ausencia de nuevas alteraciones]
            td(colspan="3") Verificar que no se presenten daños adicionales o recurrencias de la situación que motivó la intervención. 
          tr(style="background-color: #FFFFFF")
            td #[strong Necesidad de seguimiento]
            td(colspan="3") Establecer si corresponde mantener las medidas implementadas, reforzar el monitoreo o realizar una nueva evaluación técnica. 

    .titulo-con-imagen.mb-5.z-2(data-aos="fade-right")
      .titulo-con-imagen__fondo
        img.titulo-con-imagen__imagen(src="@/assets/curso/common/title-icon.png")
        h3.titulo-con-imagen__texto Registro de novedades

    .bg-secundario-s10.mb-5.z-2(data-aos="fade-up")
      .row.justify-content-center.align-items-center
        .col-lg-auto
          figure
            img(src='@/assets/curso/tema4/12.png', alt='')
        .col-lg
          .p-4
            p.mb-0(data-aos="fade-up") El registro de novedades corresponde a la documentación organizada de los acontecimientos, hallazgos y cambios identificados durante las actividades de monitoreo, inspección, intervención y seguimiento de una colección biológica. Su finalidad es conservar información verificable sobre las situaciones que afectan a los especímenes, facilitar la comunicación entre los responsables y mantener un historial que permita consultar los antecedentes de cada ejemplar o unidad de almacenamiento. Las novedades pueden relacionarse con cambios en el estado del material, variaciones ambientales, resultados de intervenciones, fallas en equipos o modificaciones de las condiciones de almacenamiento. A continuación, se presenta un ejemplo de cómo debe ser el formato.

    .row.justify-content-center.align-items-center.z-2.mb-5
      .col-lg-10
        .titulo-sexto.color-acento-contenido.mb-4
          h5 Figura 5.
          span Formato de registro de colecciones biológicas
        img.d-sm-none(data-aos="fade-up", src="@/assets/curso/tema4/13-mob.png", alt="La figura presenta un formato para documentar y realizar seguimiento a las novedades identificadas en las colecciones biológicas. El documento organiza la información necesaria para reconocer el material involucrado, describir las situaciones observadas, respaldar los hallazgos y registrar las medidas adoptadas. También incorpora espacios para identificar a los responsables y verificar el avance de las actuaciones, favoreciendo la trazabilidad, el control documental y la conservación adecuada de los especímenes.")
        img.d-none.d-sm-block(data-aos="fade-up", src="@/assets/curso/tema4/13.png", alt="La figura presenta un formato para documentar y realizar seguimiento a las novedades identificadas en las colecciones biológicas. El documento organiza la información necesaria para reconocer el material involucrado, describir las situaciones observadas, respaldar los hallazgos y registrar las medidas adoptadas. También incorpora espacios para identificar a los responsables y verificar el avance de las actuaciones, favoreciendo la trazabilidad, el control documental y la conservación adecuada de los especímenes.")

    .titulo-con-imagen.mb-5.z-2(data-aos="fade-right")
      .titulo-con-imagen__fondo
        img.titulo-con-imagen__imagen(src="@/assets/curso/common/title-icon.png")
        h3.titulo-con-imagen__texto Actualización de planes de manejo 

    p La actualización de planes de manejo es el proceso mediante el cual se revisan y ajustan las orientaciones, actividades y medidas establecidas para la conservación y administración de las colecciones biológicas, considerando los resultados del monitoreo, las intervenciones realizadas y las necesidades identificadas. 
    p.mb-5 Su aplicación permite que los procedimientos institucionales respondan a las condiciones reales de los ejemplares y de los espacios de almacenamiento, incorporando mejoras que contribuyan a reducir los riesgos y fortalecer la conservación a largo plazo. Entre los elementos que requieren con más frecuencia actualizaciones son: 

    .titulo-sexto.color-acento-contenido.mb-4
      h5 Tabla 10.
      span Principales aspectos que pueden actualizarse
    .tabla-a.color-acento-botones.tabla-a--text-left.mb-5
      table
        thead
          tr(style="background-color: #FFF5EB")
            th Elementos
            th(colspan="2") Descripción
        tbody
          tr(style="background-color: #FFFFFF")
            td #[strong Cronogramas de inspección]
            td(colspan="2") Modificar las frecuencias de revisión según la vulnerabilidad de los especímenes y los riesgos identificados. 
          tr(style="background-color: #FFFFFF")
            td #[strong Condiciones de almacenamiento]
            td(colspan="2") Ajustar la organización de espacios, gabinetes, recipientes y materiales de conservación cuando los resultados técnicos lo justifiquen. 
          tr(style="background-color: #FFFFFF")
            td #[strong Procedimientos de monitoreo]
            td(colspan="2") Revisar los puntos de medición, instrumentos, frecuencias y mecanismos utilizados para controlar las condiciones ambientales. 
          tr(style="background-color: #FFFFFF")
            td #[strong Medidas preventivas y correctivas]
            td(colspan="2") Incorporar, modificar o fortalecer acciones destinadas a disminuir riesgos y atender situaciones recurrentes. 
          tr(style="background-color: #FFFFFF")
            td #[strong Responsabilidades del personal]
            td(colspan="2") Actualizar las funciones relacionadas con inspecciones, registros, autorizaciones y seguimiento de las intervenciones. 
          tr(style="background-color: #FFFFFF")
            td #[strong Recursos y necesidades técnicas]
            td(colspan="2") Identificar requerimientos de equipos, materiales, mantenimiento, capacitación y apoyo especializado. 
          tr(style="background-color: #FFFFFF")
            td #[strong Registros e indicadores]
            td(colspan="2") Mejorar los instrumentos utilizados para documentar las novedades y evaluar el cumplimiento y la eficacia de las actividades. 

    .row.justify-content-center.mb-5
      .col-lg-10
        .cajon.color-acento-contenido.p-4
          p.mb-0 La actualización debe realizarse conforme a los mecanismos de aprobación institucionales, procurando que las modificaciones queden documentadas y puedan consultarse posteriormente. 

    .row.justify-content-center.mb-4.align-items-center.z-2
      .col-lg-8
        .bg-audio.rounded-4.p-4.py-xl-0
          .row.align-items-center.justify-content-center
            .col-sm-8.col-lg-8.py-4
              h5 ¿Sabías qué?
              p A continuación, se invita a consultar el pódcast: 
              TarjetaAudio.mb-3(
                texto="Cuando la conservación está en riesgo: detectar, actuar y proteger"
                tiempo
                :audio="require_src('@/assets/curso/podcast/222120_CF04_Podcast_02.mp3')"
                @audio-hover="mostrarIndicadorTarjetaAudio = true")
            .col-8.col-sm-4
              figure
                img.imgw-190.mb-4.mb-sm-0(src="@/assets/curso/common/mic.png", alt="")


</template>

<script>
export default {
  name: 'Tema4',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
