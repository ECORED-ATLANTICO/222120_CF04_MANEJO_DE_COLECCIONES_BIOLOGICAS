<template lang="pug">
.curso-main-container.pb-3
  BannerInterno(icono="fas fa-sitemap" titulo="Síntesis")
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5
    img(data-aos="fade-up")(src="@/assets/curso/sintesis/1.png", alt="")
    
    .row.justify-content-center.z-2
      .col-lg-10.p-4(data-aos="fade-down")
        div.banner-text.shadow
          p.mb-0 El componente formativo Procedimientos para la trazabilidad y monitoreo en colecciones biológicas ha fortalecido las competencias del aprendiz para organizar, identificar y catalogar especímenes mediante técnicas de etiquetado, codificación y verificación de registros. Asimismo, se abordó la gestión de información biológica, su sistematización mediante herramientas digitales y estándares de biodiversidad, y el control de inventarios, movimientos, consultas y préstamos. 

    .row.justify-content-center.align-items-center.mb-4.mb-lg-5
      .col-sm-2.col-lg-1
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/sintesis/2.svg", alt="" data-aos="zoom-in-down")
      .col-lg-11
        p.mb-0 Posteriormente, se profundizó en el monitoreo de las condiciones de conservación, mediante instrumentos de medición, inspecciones periódicas y reconocimiento de alteraciones físicas, químicas y biológicas. Finalmente, se desarrollaron criterios para evaluar riesgos, aplicar acciones preventivas y correctivas, cumplir medidas de seguridad, verificar resultados y actualizar los planes de manejo. Estos conocimientos permiten al aprendiz contribuir a la trazabilidad, protección y conservación del patrimonio biológico, preservando su integridad y valor científico a largo plazo. 
    

    .row.justify-content-center
      .col-lg-12.mb-5
        figure
          img(src="@/assets/curso/sintesis.svg", alt="La figura presenta la estructura del componente formativo, Procedimientos para la trazabilidad y monitoreo en colecciones biológicas organizado en cuatro temas principales: identificación y catalogación de especímenes, incluyendo etiquetado, codificación y verificación de registros; gestión de información y trazabilidad, mediante documentación, sistematización e inventarios; monitoreo de la conservación, considerando variables ambientales, inspecciones y alteraciones; y acciones preventivas y correctivas, relacionadas con evaluación de riesgos, procedimientos de intervención, medidas de seguridad, registro de novedades y actualización de planes de manejo. ")
      .col-auto
        a.anexo.mb-5(:href="obtenerLink('/downloads/Sintesis.pdf')" target="_blank")
          .anexo__icono
            img(src="@/assets/bullets/icono-pdf.svg")
          .anexo__texto
            p Anexo. Síntesis

</template>

<script>
export default {
  name: 'Sintesis',
  data: () => ({
    // variables de vue
  }),
  mounted() {
    this.$nextTick(() => {
      this.$aosRefresh()
    })
  },
  updated() {
    this.$aosRefresh()
  },
}
</script>

<style lang="sass"></style>
