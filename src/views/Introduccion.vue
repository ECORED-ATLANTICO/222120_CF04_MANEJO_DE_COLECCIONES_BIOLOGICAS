<template lang="pug">
.curso-main-container.introduccion
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
  
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span
          i.fas.fa-info
      h1 Introducción
    
    .bg-secundario.mb-4.z-2(data-aos="fade-up")
      .row.justify-content-center.align-items-center
        .col-lg-auto
          figure
            img(src='@/assets/curso/intro.png', alt='')
        .col-lg
          .p-4
            p.mb-0(data-aos="fade-up") Las colecciones biológicas constituyen una fuente fundamental de información para el estudio y la conservación de la biodiversidad. Cada espécimen representa una evidencia científica cuyo valor depende tanto de su adecuada preservación como de la confiabilidad de los datos asociados. Por ello, es necesario aplicar procedimientos que permitan mantener su identificación, organización y seguimiento, garantizando la integridad del material y su disponibilidad para futuras investigaciones.

    .row.align-items-center
      .col-lg-6
        .bg-grad-sec-cont.p-4.py-3.mb-4.mb-lg-0.rounded-4
          .row.justify-content-center.align-items-center
            .col-sm-4.col-lg-2.d-none.d-lg-block
              figure
                img(src='@/assets/curso/intro-2.png', alt='')
            .col-lg-10
              p.mb-0 En este contexto, la identificación, el etiquetado y la catalogación permiten establecer la correspondencia entre los ejemplares y sus registros. Asimismo, la gestión de información facilita la documentación de datos biológicos y de colecta, la sistematización mediante formatos, bases de datos y estándares de biodiversidad, así como la administración de inventarios y la trazabilidad de movimientos, consultas y préstamos.
      .col-lg-6
        p.mb-0 Por otra parte, el monitoreo de las condiciones de conservación permite verificar las variables ambientales, realizar inspecciones periódicas e identificar alteraciones físicas, químicas y biológicas. Los resultados obtenidos facilitan la evaluación de riesgos, la aplicación de acciones preventivas y correctivas, el registro de novedades y la actualización de los planes de manejo. Durante este componente formativo, el aprendiz fortalecerá sus habilidades para organizar y sistematizar especímenes catalogados, desarrollar actividades de monitoreo y ejecutar procedimientos de intervención seguros, contribuyendo a la protección del patrimonio biológico y al mantenimiento de su valor científico.











</template>

<script>
export default {
  name: 'Introduccion',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
