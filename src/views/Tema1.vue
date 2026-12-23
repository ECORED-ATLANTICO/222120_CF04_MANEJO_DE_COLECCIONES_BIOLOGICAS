<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 1
      h1 Identificación y catalogación de especímenes biológicos 
      
    img(data-aos="fade-up", src="@/assets/curso/tema1/1.png", alt="")
    .row.justify-content-center.z-2
      .col-lg-10.p-4(data-aos="fade-down")
        div.banner-text.shadow
          p.mb-0 La incorporación de ejemplares a las colecciones biológicas requiere desarrollar actividades organizadas que garanticen su reconocimiento y permitan mantener una relación confiable entre el material físico y la información científica asociada. Durante este proceso, es fundamental considerar las características de los organismos, las condiciones de conservación y los procedimientos establecidos por cada institución, con el propósito de evitar confusiones, pérdidas de información o inconsistencias que afecten su valor científico.
    
    .row.justify-content-center.align-items-center
      .col-lg-1.d-none.d-lg-block
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/tema1/2.png", alt="" data-aos="zoom-in-down")
      .col-lg-11
        p.mb-0 Asimismo, resulta necesario aplicar criterios técnicos que faciliten el trabajo del personal responsable y favorezcan la consulta de los ejemplares en diferentes actividades académicas y de investigación. Estas acciones contribuyen a fortalecer la trazabilidad, la calidad documental y la administración responsable del patrimonio biológico. 

    separador

    #t_1_1.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 1.1 Materiales, sistemas y especificaciones técnicas de etiquetado 
      
    .bloque-texto-g.color-terciario.p-3.p-sm-4.p-md-5.mb-5
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema1/3.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 El manejo de especímenes biológicos dentro de una colección científica exige mantener una relación clara y permanente entre cada ejemplar y la información que lo acompaña. Para lograrlo, es fundamental considerar las características del material, las condiciones ambientales a las que estará expuesto y las necesidades de conservación a largo plazo. Asimismo, se deben aplicar criterios que favorezcan la legibilidad, durabilidad y confiabilidad de la información, evitando pérdidas, confusiones o alteraciones que dificulten el reconocimiento de los ejemplares. 

    p.mb-5 Estas consideraciones contribuyen a fortalecer la organización de las colecciones, facilitar las actividades de consulta e investigación y garantizar la trazabilidad de los especímenes durante su permanencia en las instituciones responsables. 

    .titulo-con-imagen.mb-5.z-2(data-aos="fade-right")
      .titulo-con-imagen__fondo
        img.titulo-con-imagen__imagen(src="@/assets/curso/common/title-icon.png")
        h3.titulo-con-imagen__texto Materiales para el etiquetado

    p Los materiales utilizados en el etiquetado de especímenes biológicos deben garantizar que la información de identificación permanezca legible, estable y vinculada al ejemplar durante su almacenamiento, manipulación y consulta. Su selección depende del tipo de colección, las condiciones de conservación y la exposición a factores como humedad, sustancias químicas, luz y cambios de temperatura. 

    p.mb-5 Los principales materiales son: 

    .row.justify-content-center.align-items-center.mb-4.mb-lg-5
      .col-lg-4.d-none.d-xl-block
        figure
          img(src='@/assets/curso/tema1/4.png', alt='')
      .col-xl-8
        SlyderF(columnas="col-lg-6")
          .tarjeta.tarjeta--gris.p-4.pt-5.bg-sistema-h
            .row.justify-content-center.mb-3
              .col-6
                img.imgw-100(src='@/assets/curso/tema1/5.png' alt='')
            h5.mb-4.text-center Papel de calidad archivística
            p.mb-0.text-center Material libre de ácido y de adecuada resistencia, utilizado para elaborar etiquetas de especímenes conservados en seco. Favorece la estabilidad de la información durante periodos prolongados. 
          .tarjeta.tarjeta--gris.p-4.pt-5.bg-sistema-h
            .row.justify-content-center.mb-3
              .col-6
                img.imgw-100(src='@/assets/curso/tema1/6.png' alt='')
            h5.mb-4.text-center Papel resistente a medios líquidos
            p.mb-0.text-center Papel diseñado para conservar su integridad y legibilidad al entrar en contacto con soluciones preservantes compatibles. Se utiliza en etiquetas internas de recipientes que contienen especímenes conservados en líquidos. 
          .tarjeta.tarjeta--gris.p-4.pt-5.bg-sistema-h
            .row.justify-content-center.mb-3
              .col-6
                img.imgw-100(src='@/assets/curso/tema1/7.png' alt='')
            h5.mb-4.text-center Tintas permanentes
            p.mb-0.text-center Tintas de características estables, resistentes a la humedad y al deterioro, seleccionadas según el soporte y el medio de conservación. Permiten registrar información sin que se borre o se vuelva ilegible. 
          .tarjeta.tarjeta--gris.p-4.pt-5.bg-sistema-h
            .row.justify-content-center.mb-3
              .col-6
                img.imgw-100(src='@/assets/curso/tema1/8.png' alt='')
            h5.mb-4.text-center Etiquetas sintéticas
            p.mb-0.text-center Soportes elaborados con materiales resistentes, como determinados poliésteres, que pueden utilizarse en recipientes, cajas y unidades de almacenamiento, siempre que sean compatibles con las condiciones de conservación. 
          .tarjeta.tarjeta--gris.p-4.pt-5.bg-sistema-h
            .row.justify-content-center.mb-3
              .col-6
                img.imgw-100(src='@/assets/curso/tema1/9.png' alt='')
            h5.mb-4.text-center Hilos de algodón y elementos de sujeción
            p.mb-0.text-center Materiales empleados para fijar etiquetas a determinados ejemplares o soportes. Deben proporcionar estabilidad sin ejercer presión ni ocasionar daños en las estructuras biológicas. 
          .tarjeta.tarjeta--gris.p-4.pt-5.bg-sistema-h
            .row.justify-content-center.mb-3
              .col-6
                img.imgw-100(src='@/assets/curso/tema1/10.png' alt='')
            h5.mb-4.text-center Adhesivos de conservación
            p.mb-0.text-center Productos utilizados para fijar etiquetas externas o determinados soportes documentales. Deben seleccionarse según su estabilidad, compatibilidad con las superficies y condiciones de uso. 

    .row.justify-content-center.align-items-center.mb-4
      .col-xl-10
        .bg-grad-sec-cont.mb-4.mb-lg-0.rounded-4
          .row.justify-content-center.align-items-center
            .col-lg-9
              .p-4
                p.mb-0 #[strong Ejemplo de aplicación]: en una colección zoológica, un espécimen conservado en alcohol puede requerir una etiqueta interna elaborada con papel y tinta previamente comprobados como resistentes al medio preservante. Además, el recipiente puede contar con una etiqueta externa que facilite su localización. Ambas deben mantener una identificación coherente con el catálogo institucional.
            .col-sm-4.col-lg-3.d-none.d-lg-block
              figure
                img.imgw-190(src='@/assets/curso/tema1/11.png', alt='')

    .row.justify-content-center.z-2.mb-5
      .col-xl-10
        p.mb-0 Consideración técnica: no existe un material único apropiado para todas las colecciones. Antes de seleccionar papeles, tintas, adhesivos o elementos de sujeción, es necesario verificar su compatibilidad con los especímenes y los procedimientos establecidos por la institución.

    .titulo-con-imagen.mb-5.z-2(data-aos="fade-right")
      .titulo-con-imagen__fondo
        img.titulo-con-imagen__imagen(src="@/assets/curso/common/title-icon.png")
        h3.titulo-con-imagen__texto Sistema de etiquetado

    .bg-botones.mb-4.z-2(data-aos="fade-up")
      .row.justify-content-center.align-items-center
        .col-lg-4
          figure
            img(src='@/assets/curso/tema1/12.png', alt='')
        .col-lg-8
          .p-4
            p.mb-0(data-aos="fade-up") Los sistemas de etiquetado son los mecanismos utilizados para identificar y relacionar los especímenes biológicos con la información registrada en las colecciones científicas. Su aplicación permite mantener un control organizado sobre los ejemplares, facilitar su reconocimiento y garantizar que los datos asociados permanezcan disponibles durante los procesos de almacenamiento, consulta e investigación. 

    .row.justify-content-center.align-items-center.mb-4.mb-lg-5.z-2
      .col-lg-1.d-none.d-lg-block
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/tema1/13.png", alt="" data-aos="zoom-in-down")
      .col-lg-11
        p.mb-0 La elección del sistema depende del tipo de colección, las características de los especímenes, las condiciones de conservación y los recursos tecnológicos de la institución. A continuación, se presentan los principales sistemas de etiquetado utilizados en las colecciones científicas, considerando sus particularidades y aplicaciones en el manejo del material biológico. 

    .row.justify-content-center.align-items-center.mb-4.mb-lg-5.z-2
      .col-lg-9
        AcordionA(tipo="b" clase-tarjeta="tarjeta bg-secundario-s5")
          div(titulo="Etiquetado manual ")
            div
              p.mb-0 Utiliza etiquetas diligenciadas a mano con tintas permanentes y soportes apropiados. Es frecuente en colecciones tradicionales y resulta útil para registrar datos de identificación cuando no se dispone de equipos de impresión especializados. 
          div(titulo="Etiquetado impreso ")
            div
              p.mb-0 Emplea etiquetas elaboradas mediante impresoras y materiales compatibles con las condiciones de conservación. Favorece la uniformidad, la legibilidad y la organización de la información en colecciones con numerosos ejemplares. 
          div(titulo="Etiquetado mediante códigos de barras ")
            div
              p.mb-0 Incorpora códigos gráficos que pueden leerse mediante dispositivos electrónicos. Permite relacionar rápidamente el espécimen con su registro digital y facilita las actividades de inventario, consulta y seguimiento. 
          div(titulo="Etiquetado mediante códigos QR ")
            div
              p.mb-0 Utiliza códigos bidimensionales que pueden almacenar identificadores o enlaces a registros digitales. Facilita el acceso a información complementaria mediante dispositivos compatibles, sin necesidad de incluir todos los datos en la etiqueta física. 
          div(titulo="Etiquetado mediante identificación por radiofrecuencia (RFID) ")
            div
              p.mb-0 Emplea etiquetas electrónicas que transmiten identificadores a lectores especializados mediante ondas de radio. Puede facilitar el control de inventarios y la identificación de unidades de almacenamiento sin requerir lectura óptica directa. 
      .col-sm-6.col-lg-3.d-none.d-lg-block
        figure
          img(data-aos="fade-down-right", src="@/assets/curso/tema1/14.png", alt="")

    p.mb-5 Independientemente del sistema utilizado, cada etiqueta debe mantener una identificación estable y verificable. Los códigos de barras, QR y RFID complementan la información documental, pero no sustituyen la necesidad de conservar datos esenciales de identificación legibles y accesibles. 
    
    .titulo-con-imagen.mb-5.z-2(data-aos="fade-right")
      .titulo-con-imagen__fondo
        img.titulo-con-imagen__imagen(src="@/assets/curso/common/title-icon.png")
        h3.titulo-con-imagen__texto Las especificaciones técnicas de etiquetado 

    .row.justify-content-center.align-items-center.mb-4.mb-lg-5
      .col-sm-4.col-lg-2.d-none.d-lg-block
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/tema1/15.png", alt="" data-aos="zoom-in-down")
      .col-lg-10
        p Establecen los requisitos que deben cumplir las etiquetas utilizadas para identificar los especímenes de una colección biológica. Su aplicación permite garantizar la legibilidad, resistencia, estabilidad y permanencia de la información asociada a cada ejemplar, evitando errores de identificación o pérdidas de datos durante su almacenamiento, manipulación y consulta.
        p.mb-0 Estas condiciones deben adaptarse al tipo de espécimen, el método de conservación, los materiales empleados y los procedimientos establecidos por la institución responsable. 

    .row.justify-content-center.align-items-center.z-2
      .col-lg-10
        .titulo-sexto.color-acento-contenido.mb-4
          h5 Figura 1.
          span Especificaciones técnicas de etiquetado
        img.d-sm-none(data-aos="fade-up", src="@/assets/curso/tema1/16-mob.png", alt="La figura presenta un ejemplo de etiquetado de un espécimen biológico conservado en un recipiente, acompañado de elementos que explican los requisitos necesarios para garantizar su correcta identificación. Se destaca la importancia de utilizar materiales adecuados, mantener información clara y verificable, asegurar la correspondencia de los registros y conservar las etiquetas en buen estado. Estas condiciones favorecen la trazabilidad, la organización y la protección de los ejemplares en las colecciones científicas.")
        img.d-none.d-sm-block(data-aos="fade-up", src="@/assets/curso/tema1/16.png", alt="La figura presenta un ejemplo de etiquetado de un espécimen biológico conservado en un recipiente, acompañado de elementos que explican los requisitos necesarios para garantizar su correcta identificación. Se destaca la importancia de utilizar materiales adecuados, mantener información clara y verificable, asegurar la correspondencia de los registros y conservar las etiquetas en buen estado. Estas condiciones favorecen la trazabilidad, la organización y la protección de los ejemplares en las colecciones científicas.")

    separador

    #t_1_2.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 1.2 Procedimientos de identificación, codificación y catalogación de especímenes

    img(data-aos="fade-up")(src="@/assets/curso/tema1/17.png", alt="")
    .row.justify-content-center.z-2
      .col-lg-10.p-4(data-aos="fade-down")
        div.banner-text.shadow
          p.mb-0 La gestión de colecciones biológicas requiere desarrollar actividades organizadas que permitan mantener un control preciso y confiable de los ejemplares incorporados al patrimonio científico. Para ello, es fundamental establecer criterios que favorezcan la uniformidad de los registros, eviten confusiones entre las muestras y faciliten la recuperación de la información durante las actividades de consulta e investigación. Asimismo, resulta importante garantizar que los datos asociados a cada espécimen se mantengan actualizados y puedan verificarse en cualquier momento. Estas acciones fortalecen la trazabilidad, mejoran la administración de las colecciones y contribuyen a preservar el valor científico de los ejemplares a lo largo del tiempo.

    .titulo-con-imagen.mb-5.z-2(data-aos="fade-right")
      .titulo-con-imagen__fondo
        img.titulo-con-imagen__imagen(src="@/assets/curso/common/title-icon.png")
        h3.titulo-con-imagen__texto Procedimiento de identificación de especímenes biológicos 

    p.mb-5 La identificación permite reconocer las características de un espécimen y determinar su clasificación taxonómica con el nivel de precisión que permita la evidencia disponible. Para ello, se emplean observaciones morfológicas, claves taxonómicas, literatura especializada y, cuando es necesario, métodos complementarios. Para reconocer adecuadamente un espécimen biológico, es necesario seguir una secuencia de actividades que permita examinar sus características y verificar la información científica disponible. A continuación, se presentan los pasos que orientan este procedimiento y favorecen una identificación confiable. 

    .row.justify-content-center.align-items-center.mb-5
      .col-lg-9
        .row-table
          .row-table__line.bg-secundario-s10
            .row-table__img
              figure
                img(src="@/assets/curso/tema4/14.svg", alt="")
            p.mb-0 #[strong Examinar el espécimen:] Observar detalladamente sus características físicas, morfológicas y biológicas para identificar los rasgos que permitan su clasificación. 
          .row-table__line.bg-secundario-s5
            .row-table__img
              figure
                img(src="@/assets/curso/tema4/15.svg", alt="")
            p.mb-0 #[strong Comparar características:] Contrastar los rasgos observados con claves taxonómicas, guías de identificación, literatura especializada o ejemplares de referencia. 
          .row-table__line.bg-secundario-s10
            .row-table__img
              figure
                img(src="@/assets/curso/tema4/16.svg", alt="")
            p.mb-0 #[strong Determinar el grupo taxonómico:] Establecer su clasificación dentro de las categorías correspondientes, como reino, filo, clase, orden, familia, género y especie, según el nivel de identificación alcanzado. 
          .row-table__line.bg-secundario-s5
            .row-table__img
              figure
                img(src="@/assets/curso/tema4/17.svg", alt="")
            p.mb-0 #[strong Verificar la denominación científica:] Consultar bases de datos y fuentes científicas confiables para confirmar el nombre científico, su validez y posibles actualizaciones taxonómicas. 
          .row-table__line.bg-secundario-s10
            .row-table__img
              figure
                img(src="@/assets/curso/tema4/18.svg", alt="")
            p.mb-0 #[strong Registrar la identificación:] Documentar los resultados, incluyendo el nombre común (si aplica), nombre científico, clasificación taxonómica, fuente consultada y datos del responsable de la identificación. 
          .row-table__line.bg-secundario-s5
            .row-table__img
              figure
                img(src="@/assets/curso/tema4/19.svg", alt="")
            p.mb-0 #[strong Actualizar la información:] Revisar periódicamente la identificación y actualizar los registros cuando existan nuevas evidencias científicas, cambios en la clasificación o correcciones en la denominación. 
      .col-lg-3.d-none.d-lg-block
        figure
          img(data-aos="fade-down-right", src="@/assets/curso/tema1/18.png", alt="")

    .titulo-con-imagen.mb-5.z-2(data-aos="fade-right")
      .titulo-con-imagen__fondo
        img.titulo-con-imagen__imagen(src="@/assets/curso/common/title-icon.png")
        h3.titulo-con-imagen__texto Procedimiento de codificación de especímenes biológicos

    .bloque-texto-g.color-acento-contenido.p-3.p-sm-4.p-md-5.mb-5
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema1/19.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 La codificación permite asignar un identificador a cada espécimen o unidad catalogable, con el propósito de diferenciarlo de los demás ejemplares y vincularlo con sus registros documentales y digitales. Los códigos deben seguir un sistema institucional que evite duplicidades y mantenga la identificación a lo largo del tiempo. La asignación de identificadores requiere un procedimiento organizado que permita diferenciar cada ejemplar y mantener su relación con los registros institucionales. A continuación, se presentan los pasos necesarios para garantizar una codificación uniforme y facilitar la trazabilidad de los especímenes. 

    SlyderF(columnas="col-lg-6 col-xl-4 mb-5")
      .tarjeta.bg-primario-p5.p-4.pt-5.bg-sistema-h
        .row.justify-content-center.mb-3
          .col-6
            img.imgw-100(src='@/assets/curso/tema1/20.png' alt='')
        p.mb-0.text-center #[strong Consultar el sistema de codificación institucional]: revisar los lineamientos y criterios establecidos por la institución para la asignación de códigos. 
      .tarjeta.bg-primario-p5.p-4.pt-5.bg-sistema-h
        .row.justify-content-center.mb-3
          .col-6
            img.imgw-100(src='@/assets/curso/tema1/21.png' alt='')
        p.mb-0.text-center #[strong Verificar identificadores existentes]: comprobar si el espécimen ya cuenta con un código asignado, evitando duplicidades o registros inconsistentes. 
      .tarjeta.bg-primario-p5.p-4.pt-5.bg-sistema-h
        .row.justify-content-center.mb-3
          .col-6
            img.imgw-100(src='@/assets/curso/tema1/22.png' alt='')
        p.mb-0.text-center #[strong Asignar un código único]: generar un identificador conforme a la estructura de codificación institucional, garantizando que sea exclusivo para cada espécimen. 
      .tarjeta.bg-primario-p5.p-4.pt-5.bg-sistema-h
        .row.justify-content-center.mb-3
          .col-6
            img.imgw-100(src='@/assets/curso/tema1/23.png' alt='')
        p.mb-0.text-center #[strong Incorporar el código en la etiqueta]: registrar el identificador en la etiqueta correspondiente, procurando que sea legible, permanente y esté correctamente asociado al espécimen. 
      .tarjeta.bg-primario-p5.p-4.pt-5.bg-sistema-h
        .row.justify-content-center.mb-3
          .col-6
            img.imgw-100(src='@/assets/curso/tema1/24.png' alt='')
        p.mb-0.text-center #[strong Relacionar los registros]: vincular el código con la documentación física, el inventario institucional y la base de datos digital para facilitar su seguimiento y consulta. 
      .tarjeta.bg-primario-p5.p-4.pt-5.bg-sistema-h
        .row.justify-content-center.mb-3
          .col-6
            img.imgw-100(src='@/assets/curso/tema1/25.png' alt='')
        p.mb-0.text-center #[strong Verificar la correspondencia de la información]: comprobar que el código coincida en la etiqueta, el inventario y los registros digitales, corrigiendo cualquier inconsistencia detectada. 

    .titulo-con-imagen.mb-5.z-2(data-aos="fade-right")
      .titulo-con-imagen__fondo
        img.titulo-con-imagen__imagen(src="@/assets/curso/common/title-icon.png")
        h3.titulo-con-imagen__texto Procedimiento de catalogación de especímenes biológicos 

    .row.justify-content-center.align-items-center.mb-4.mb-lg-5.z-2
      .col-lg-1.d-none.d-lg-block
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/tema1/26.png", alt="" data-aos="zoom-in-down")
      .col-lg-11
        p.mb-0 La catalogación permite incorporar formalmente los ejemplares al sistema documental de una colección mediante el registro organizado de sus características e información asociada. Este procedimiento facilita las consultas, los inventarios, el seguimiento y la utilización científica del material. La incorporación de ejemplares al catálogo institucional exige verificar y organizar la información científica y administrativa asociada. A continuación se presentan las actividades que deben desarrollarse para mantener registros completos, actualizados y confiables, facilitando la consulta y el seguimiento de los especímenes.

    .row.justify-content-center.align-items-center
      .col-sm-6.col-lg-3
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/tema1/27.png", alt="" data-aos="zoom-in-down")
      .col-lg-7
        LineaTiempoD.color-secundario
          div(numero="A" titulo=" Revisar la documentación de procedencia e ingreso")
            p.mb-0 Consultar los documentos que respaldan el origen, recepción y registro del espécimen, verificando que la información esté completa. 
          div(numero="B" titulo=" Verificar el identificador asignado")
            p.mb-0 Comprobar que el código único del espécimen corresponda con el registrado en el sistema institucional, evitando inconsistencias o duplicidades. 
          div(numero="C" titulo=" Registrar la información taxonómica y de recolección")
            p.mb-0 Incorporar el nombre científico, clasificación taxonómica, lugar, fecha, responsable y demás datos disponibles sobre su recolección. 
          div(numero="D" titulo=" Documentar la preparación y conservación")
            p.mb-0 Registrar los procedimientos aplicados al espécimen, el tipo de conservación, las condiciones de almacenamiento y su ubicación física. 
          div(numero="E" titulo=" Vincular fotografías y documentos asociados")
            p.mb-0 Incorporar imágenes, fichas técnicas, actas, soportes y demás archivos que complementen la información y faciliten su consulta. 
          div(numero="F" titulo=" Validar y actualizar el catálogo institucional")
            p.mb-0 Revisar la integridad y coherencia de los datos registrados, realizar las correcciones necesarias y actualizar la información en el catálogo oficial. 

    separador
    #t_1_3.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 1.3 Verificación de correspondencia entre especímenes, etiquetas y registros 

    .row.justify-content-center.align-items-center.mb-4.z-2
      .col-lg-9
        p La gestión adecuada de las colecciones biológicas requiere mantener un control riguroso sobre la información asociada a cada ejemplar, con el propósito de garantizar su confiabilidad y evitar inconsistencias que puedan afectar su valor científico. Durante este proceso, es fundamental prestar atención a los detalles, aplicar criterios técnicos uniformes y reconocer oportunamente posibles errores u omisiones. Estas actividades permiten fortalecer la calidad de la documentación, facilitar el seguimiento de los especímenes y brindar mayor seguridad durante las consultas, investigaciones y procedimientos institucionales, contribuyendo así a la conservación y administración responsable del patrimonio biológico. 
        .bg-grad-sec-cont.p-4.py-3.mb-4.mb-lg-0.rounded-4
          .row.justify-content-center.align-items-center
            .p-0.col-lg-1.d-none.d-lg-block
              figure
                img.imgw-60(src='@/assets/curso/tema1/29.png', alt='')
            .col-lg-11
              p.mb-0 La verificación de correspondencia es el procedimiento técnico mediante el cual se comprueba que la información asociada a un espécimen biológico coincida con los datos presentes en su etiqueta y en los registros físicos o digitales de la colección. Su finalidad es detectar inconsistencias, prevenir errores de identificación y garantizar la trazabilidad de los ejemplares durante su almacenamiento, consulta y utilización científica. 
      .col-sm-6.col-lg-3.d-none.d-lg-block
        figure
          img(data-aos="fade-down-right", src="@/assets/curso/tema1/28.png", alt="")
    
    p.mb-5 Este procedimiento requiere revisar tres elementos fundamentales:

    .row.justify-content-center.mb-3
      .col-xl-4.col-lg-6.col-md-9.col-11.mb-4.mb-xl-0
        .crd_hover_txt(data-aos="flip-left").tarjeta
          .crd_hover_txt--img
            figure
              img(src="@/assets/curso/tema1/30.png", alt="alt")
          .crd_hover_txt--body
            h4.mb-3.text-center Espécimen biológico 
            p.mb-0 Verificar que las características físicas y morfológicas del ejemplar, su estado de conservación, integridad y condiciones de almacenamiento correspondan con la información documentada. Comprobar que no presente daños, alteraciones o deterioros que comprometan su identificación o conservación. 
      .col-xl-4.col-lg-6.col-md-9.col-11.mb-4.mb-xl-0
        .crd_hover_txt(data-aos="flip-left").tarjeta
          .crd_hover_txt--img
            figure
              img(src="@/assets/curso/tema1/31.png", alt="alt")
          .crd_hover_txt--body
            h4.mb-3.text-center Etiqueta de identificación 
            p.mb-0 Comprobar que el código de catálogo, la identificación taxonómica y los datos disponibles sean legibles, estén correctamente asociados al espécimen y coincidan con los registros institucionales. Verificar que la etiqueta se encuentre en buen estado, correctamente ubicada y sin información contradictoria o incompleta. 
    
      .col-xl-4.col-lg-6.col-md-9.col-11.mb-4.mb-xl-0
        .crd_hover_txt(data-aos="flip-left").tarjeta
          .crd_hover_txt--img
            figure
              img(src="@/assets/curso/tema1/32.png", alt="alt")
          .crd_hover_txt--body
            h4.mb-3.text-center Registros de la colección 
            p.mb-0 Revisar la información almacenada en inventarios, fichas de catálogo y bases de datos, identificando posibles diferencias, omisiones o duplicidades. Confirmar que los datos de procedencia, recolección, identificación, conservación y ubicación estén completos, actualizados y vinculados al identificador correspondiente. 

    .row.justify-content-center.mb-5
      .col-lg-10
        .cajon.color-acento-contenido.p-4
          p.mb-0 Cuando se detecten diferencias entre el espécimen, la etiqueta y los registros, no deben modificarse los datos sin verificar previamente las fuentes documentales y contar con la autorización correspondiente. La trazabilidad exige conservar evidencia de las correcciones realizadas. 


</template>

<script>
export default {
  name: 'Tema1',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
