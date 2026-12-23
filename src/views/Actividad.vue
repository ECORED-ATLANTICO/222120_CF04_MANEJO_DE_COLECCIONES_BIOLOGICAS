<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno(icono="far fa-question-circle" titulo="Actividad didáctica")
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5
      // Para cuestionario usar: <ActividadController :cuestionario="cuestionario"/>
      // Para parrafo usar: <ActividadController :parrafo="parrafo"/>
      #Actividad                
      <ActividadController :cuestionario="cuestionario"/>
  
  </template>

<script>
import ActividadController from '@ecored-sena/boulder-kit/plugin/components/actividad/ActividadController.vue'

export default {
  name: 'ActividadDidactica',
  components: {
    ActividadController,
  },
  data: () => ({
    cuestionario: {
      tema: 'Decisiones para el registro acústico científico ',
      titulo: 'Cuestionario',
      introduccion:
        '<b> Objetivo:</b> seleccionar equipos, parámetros de captura y procedimientos de muestreo, georreferenciación y gestión de información, mediante el análisis de conceptos y situaciones de campo, para obtener registros acústicos de calidad y trazables, según los requisitos ambientales y de seguridad aplicables. ',
      barajarPreguntas: true,
      titulo_aprobado: '¡BUEN TRABAJO!',
      titulo_reprobado: 'VUELVA A INTENTARLO',
      preguntas: [
        {
          id: 1,
          texto:
            '¿Cuál es la finalidad principal de los sistemas de etiquetado en una colección biológica?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Reemplazar la identificación taxonómica del espécimen.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Relacionar cada espécimen con la información registrada y facilitar su reconocimiento y seguimiento.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto:
                'Reducir la cantidad de datos que conserva la institución.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Permitir que los ejemplares se almacenen sin inventario.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'La respuesta es correcta. El aprendiz reconoce que el etiquetado mantiene la relación entre el ejemplar y su información documental, y favorece su trazabilidad.',
          mensaje_incorrecto:
            'Respuesta incorrecta, revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 2,
          texto:
            '¿Qué característica debe cumplir un material utilizado para elaborar etiquetas internas de recipientes con especímenes conservados en líquidos?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Debe disolverse gradualmente para integrarse al medio preservante.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Debe ser idéntico al material de las etiquetas externas, sin importar el uso.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Debe conservar su integridad y legibilidad al entrar en contacto con una solución preservante compatible.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto:
                'Debe impedir que la información pueda consultarse durante el almacenamiento.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'La respuesta es correcta. El aprendiz identifica que las etiquetas internas requieren materiales y tintas compatibles con el medio de conservación para mantener legible la información.',
          mensaje_incorrecto:
            'Respuesta incorrecta, revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 3,
          texto:
            'Durante la identificación de un espécimen, ¿qué acción permite contrastar sus rasgos observados con información científica de referencia?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Comparar sus características con claves taxonómicas, guías, literatura especializada o ejemplares de referencia.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto:
                'Asignarle directamente un nombre común sin revisar sus características.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Modificar la etiqueta para que coincida con el primer registro disponible.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Incorporarlo al inventario sin determinar su clasificación.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'La respuesta es correcta. El aprendiz reconoce que la comparación con fuentes taxonómicas y ejemplares de referencia respalda una identificación confiable.',
          mensaje_incorrecto:
            'Respuesta incorrecta, revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 4,
          texto:
            '¿Qué criterio debe seguirse al asignar un código a un espécimen biológico?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Utilizar un código que pueda repetirse en varios ejemplares.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Cambiar el código cada vez que el espécimen sea consultado.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Asignar un código distinto únicamente a los especímenes que se prestan.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Aplicar el sistema institucional y verificar que el identificador sea único y no esté previamente asignado.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            'La respuesta es correcta. El aprendiz comprende que el código único evita duplicidades y permite vincular el espécimen con sus registros físicos y digitales.',
          mensaje_incorrecto:
            'Respuesta incorrecta, revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 5,
          texto:
            'Si se detecta una diferencia entre el espécimen, su etiqueta y la base de datos, ¿cuál es el procedimiento adecuado?',
          imagen: '@/assets/actividad/imagen5.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Modificar de inmediato los tres registros sin conservar evidencia.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Eliminar la etiqueta y conservar únicamente la información digital.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Verificar las fuentes documentales y obtener la autorización correspondiente antes de corregir, conservando evidencia de los cambios.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto:
                'Asignar un nuevo nombre científico para resolver la diferencia.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'La respuesta es correcta. El aprendiz reconoce que las inconsistencias deben verificarse antes de corregirse y que la trazabilidad exige conservar evidencia de las modificaciones.',
          mensaje_incorrecto:
            'Respuesta incorrecta, revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 6,
          texto:
            '¿Cuál de los siguientes datos corresponde a la información de colecta de un espécimen?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Únicamente el nombre de la persona que consulta la colección.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Fecha y lugar de colecta, coordenadas geográficas, responsable, método y características del hábitat.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Solo el número de estante donde se almacena.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'El costo de los materiales utilizados para su preservación.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'La respuesta es correcta. El aprendiz identifica que la información de colecta documenta el contexto geográfico, temporal y ambiental de obtención del espécimen.',
          mensaje_incorrecto:
            'Respuesta incorrecta, revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 7,
          texto:
            '¿Qué estándar establece términos comunes para describir registros de biodiversidad, incluidos organismos, identificación taxonómica, eventos de colecta y ubicación?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Darwin Core (DwC).',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Ecological Metadata Language (EML).',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Plinian Core.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Un formato interno de préstamo.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'La respuesta es correcta. El aprendiz reconoce que Darwin Core facilita el intercambio de datos de biodiversidad mediante términos comunes.',
          mensaje_incorrecto:
            'Respuesta incorrecta, revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 8,
          texto:
            '¿Cuál es una función de las bases de datos relacionales en la gestión de colecciones biológicas?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Sustituir la inspección física de los especímenes.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Eliminar la necesidad de identificar cada ejemplar.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Almacenar únicamente fotografías sin información asociada.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Relacionar mediante identificadores los datos de especímenes, colectas, ubicaciones, determinaciones y movimientos.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            'La respuesta es correcta. El aprendiz comprende que las bases de datos relacionales vinculan información mediante identificadores y reducen la repetición innecesaria de datos.',
          mensaje_incorrecto:
            'Respuesta incorrecta, revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 9,
          texto:
            '¿Qué información debe documentarse al registrar un préstamo de especímenes?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Solo el nombre común de la especie.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'La fecha de colecta original, sin otros datos.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Fechas, responsables, motivos, destino y condiciones de devolución.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto:
                'Únicamente el número total de ejemplares de la colección.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'La respuesta es correcta. El aprendiz reconoce que el registro de movimientos y préstamos permite identificar responsables y mantener el seguimiento de los ejemplares.',
          mensaje_incorrecto:
            'Respuesta incorrecta, revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 10,
          texto:
            '¿Cuál es el propósito principal de administrar inventarios en una colección biológica?',
          imagen: '@/assets/actividad/imagen5.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Conocer la cantidad, identificación, ubicación y estado de los especímenes, y mantener actualizada esa información.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto:
                'Reemplazar los registros de catalogación por conteos ocasionales.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Restringir toda consulta de los ejemplares.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Registrar únicamente los especímenes que presentan deterioro.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'La respuesta es correcta. El aprendiz identifica que el inventario permite controlar existencias, ubicación y estado, y verificar la correspondencia entre registros y ejemplares.',
          mensaje_incorrecto:
            'Respuesta incorrecta, revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 11,
          texto:
            '¿Por qué no existe un único rango ambiental aplicable a todas las colecciones biológicas?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Porque las mediciones ambientales no son necesarias en colecciones científicas.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Porque los parámetros dependen del tipo de espécimen, el método de conservación y los requerimientos institucionales.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto:
                'Porque cada espécimen debe almacenarse siempre a temperatura ambiente.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Porque la humedad y la iluminación no influyen en la conservación.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'La respuesta es correcta. El aprendiz comprende que los parámetros ambientales deben establecerse según las características de cada colección y sus métodos de conservación.',
          mensaje_incorrecto:
            'Respuesta incorrecta, revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 12,
          texto:
            '¿Qué permiten determinar los instrumentos de medición ambiental utilizados en las áreas de almacenamiento?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'La clasificación taxonómica definitiva de cada espécimen.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'El número de consultas realizadas por los investigadores.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'La cantidad de etiquetas disponibles en el inventario.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Las condiciones del entorno y sus variaciones frente a los parámetros de conservación establecidos.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            'La respuesta es correcta. El aprendiz reconoce que los instrumentos ambientales proporcionan datos para identificar variaciones y verificar las condiciones de conservación.',
          mensaje_incorrecto:
            'Respuesta incorrecta, revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 13,
          texto:
            '¿De qué depende la frecuencia con que se inspecciona una colección biológica?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Exclusivamente del número de personas que trabajan en la institución.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'De la antigüedad del edificio, sin considerar los especímenes.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Del tipo de colección, las características de los ejemplares, el método de conservación, los antecedentes de deterioro y las condiciones de las instalaciones.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'De una periodicidad idéntica para todas las colecciones.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'La respuesta es correcta. El aprendiz identifica que la frecuencia de inspección se define según los riesgos y las necesidades particulares de cada colección.',
          mensaje_incorrecto:
            'Respuesta incorrecta, revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 14,
          texto:
            'Una fractura o deformación en la estructura de un espécimen corresponde principalmente a una alteración de tipo:',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Físico.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Químico.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Biológico.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Documental.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'La respuesta es correcta. El aprendiz distingue las alteraciones físicas como cambios en la estructura, forma, dimensiones o integridad del espécimen.',
          mensaje_incorrecto:
            'Respuesta incorrecta, revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 15,
          texto:
            '¿Cuál situación constituye un ejemplo de alteración biológica en una colección?',
          imagen: '@/assets/actividad/imagen5.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Una etiqueta con tinta ilegible.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'La presencia y actividad de hongos o insectos que deterioran especímenes o materiales de conservación.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Una variación en el código de catálogo.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'La modificación de la ubicación registrada en el inventario.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'La respuesta es correcta. El aprendiz reconoce que hongos, insectos, bacterias y otros organismos pueden actuar como agentes de deterioro biológico.',
          mensaje_incorrecto:
            'Respuesta incorrecta, revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 16,
          texto:
            '¿Qué información debe considerarse al evaluar un riesgo para una colección biológica?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Únicamente el valor económico de los recipientes.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Solo la cantidad de personas que visitan la colección.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'La apariencia externa de las etiquetas, sin revisar el entorno.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Las condiciones de almacenamiento, las características y vulnerabilidades del material, y los resultados del monitoreo.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            'La respuesta es correcta. El aprendiz comprende que la evaluación de riesgos relaciona amenazas, vulnerabilidades y resultados del monitoreo para valorar la probabilidad y las consecuencias de un evento.',
          mensaje_incorrecto:
            'Respuesta incorrecta, revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 17,
          texto:
            '¿Cuál es la diferencia fundamental entre una acción preventiva y una acción correctiva?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'La preventiva se aplica únicamente después de un daño y la correctiva antes de que ocurra.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Ambas se limitan a actualizar los registros digitales.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'La preventiva busca evitar o disminuir posibles daños; la correctiva atiende situaciones o alteraciones que ya se presentaron.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto:
                'La preventiva se aplica solo a etiquetas y la correctiva solo a inventarios.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'La respuesta es correcta. El aprendiz diferencia las medidas orientadas a reducir la posibilidad de deterioro de aquellas destinadas a atender condiciones ya identificadas.',
          mensaje_incorrecto:
            'Respuesta incorrecta, revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 18,
          texto:
            '¿Cuál es una medida adecuada cuando una intervención implica sustancias químicas o procedimientos especializados?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Permitir que cualquier visitante realice el procedimiento.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Ejecutarla sin documentar los materiales utilizados.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Aplicarla de manera inmediata, sin evaluar los riesgos.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Verificar que esté autorizada y que sea ejecutada por personal competente, conforme a los protocolos institucionales.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            'La respuesta es correcta. El aprendiz identifica que las intervenciones especializadas requieren autorización, competencia técnica y cumplimiento de los protocolos de seguridad.',
          mensaje_incorrecto:
            'Respuesta incorrecta, revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 19,
          texto:
            '¿Cómo se evalúa la eficacia de una acción implementada para atender un riesgo de conservación?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Mediante la comparación de las condiciones anteriores y posteriores, usando inspecciones, mediciones y evidencias disponibles.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto:
                'Únicamente verificando que la actividad haya sido programada.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Eliminando los registros previos para evitar diferencias.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Esperando a que se presente una nueva alteración.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'La respuesta es correcta. El aprendiz reconoce que la evaluación compara las condiciones antes y después de la intervención y verifica el control del riesgo y la ausencia de nuevas alteraciones.',
          mensaje_incorrecto:
            'Respuesta incorrecta, revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 20,
          texto:
            '¿Qué propósito cumple la actualización de los planes de manejo de una colección biológica?',
          imagen: '@/assets/actividad/imagen5.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Eliminar los procedimientos institucionales que ya están documentados.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Ajustar orientaciones, actividades y medidas según los resultados del monitoreo, las intervenciones y las necesidades identificadas.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto:
                'Reemplazar los registros de novedades por instrucciones verbales.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Mantener sin cambios las medidas, aunque las condiciones de conservación hayan variado.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'La respuesta es correcta. El aprendiz reconoce que la evaluación compara las condiciones antes y después de la intervención y verifica el control del riesgo y la ausencia de nuevas alteraciones.',
          mensaje_incorrecto:
            'Respuesta incorrecta, revise nuevamente el contenido del componente formativo.',
        },
      ],
      mensaje_final_aprobado:
        '¡Muy bien! Ha alcanzado al menos el 70 % de respuestas correctas. Ha fortalecido sus criterios para alistar recursos, obtener registros acústicos y gestionar su información. Revise la retroalimentación y los temas que aún necesite afianzar.',
      mensaje_final_reprobado:
        'Continúe fortaleciendo sus conocimientos. Revise la retroalimentación, retome los apartados relacionados con sus respuestas incorrectas y vuelva a realizar la actividad para afianzar sus decisiones.',
    },
  }),
}
</script>
