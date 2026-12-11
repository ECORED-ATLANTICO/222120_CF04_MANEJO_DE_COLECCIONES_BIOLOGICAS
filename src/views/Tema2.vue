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

    p El registro de datos biológicos es el proceso mediante el cual se recopila, documenta y organiza la información científica relacionada con las características de los especímenes que forman parte de una colección biológica. Su finalidad es mantener datos precisos y verificables que permitan reconocer los ejemplares, facilitar su estudio y conservar la información necesaria para futuras investigaciones. 
    p.mb-5 Estos registros deben elaborarse siguiendo criterios institucionales y procedimientos estandarizados, con el propósito de garantizar la calidad, integridad y trazabilidad de la información. Cada dato debe registrarse de manera clara, utilizando criterios técnicos que faciliten su interpretación y permitan relacionarlo con el ejemplar correspondiente. 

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
