import type { Dictionary } from "./en.ts";

/**
 * Contenido en español. Debe cumplir el tipo `Dictionary` definido por la
 * versión inglesa: una traducción ausente es un error de compilación.
 *
 * Norma editorial: nunca describir como demostrado algo que solo está
 * planificado. Las cifras citadas son de los autores referenciados, no
 * resultados de NeuroLink AI.
 */
export const es: Dictionary = {
  locale: "es",
  meta: {
    title: "NeuroLink AI — Más allá de las palabras",
    description:
      "Un proyecto de investigación abierta que explora la comunicación voluntaria entre el lenguaje interior humano y la inteligencia artificial, con la privacidad mental como principio.",
  },
  common: {
    skip: "Saltar al contenido",
    brand: "NeuroLink AI",
    logoAlt:
      "Logotipo de NeuroLink AI: un cerebro azul atravesado por pistas de circuito y rodeado por una órbita, sobre el nombre NeuroLink AI y el lema «Brain · Privacy · AI»",
    home: "NeuroLink AI — volver al inicio",
    sections: "Secciones",
    menuOpen: "Abrir navegación",
    menuClose: "Cerrar navegación",
    language: "Idioma",
    theme: "Apariencia",
    themeLight: "Claro",
    themeDark: "Oscuro",
    github: "GitHub",
    githubLong: "Ver en GitHub",
    newTab: "se abre en una pestaña nueva",
    stage: "Fase de investigación",
    stageNote: "Dos evaluaciones EEG · sin evidencia",
    conceptual: "Ilustración conceptual",
    notData: "no son datos registrados",
    photograph: "Fotografía",
    source: "Fuente",
    readMore: "Leer el documento",
    imageUnavailable: "Fotografía no disponible: consulta el enlace de la fuente.",
  },
  status: {
    pilot: "Piloto ejecutado · sin validar",
    documented: "Documentado",
    prototype: "Prototipo de software",
    planned: "Planificado",
    optional: "Opcional",
    reference: "Referencia externa",
    question: "Pregunta abierta",
  },
  nav: {
    overview: "Inicio",
    vision: "Visión",
    privacy: "Firewall de privacidad",
    research: "Investigación",
    technology: "Tecnología",
    tiara: "Prometeo Tiara",
    exchange: "Bidireccional",
    dreams: "Sueños",
    roadmap: "Hoja de ruta",
    open: "Ciencia abierta",
  },
  hero: {
    eyebrow: "Lenguaje interior → IA",
    eyebrowNote: "Un proyecto de investigación abierta",
    title: "Más allá de las palabras.",
    lead: "¿Y si tu voz interior pudiera comunicarse con la inteligencia artificial?",
    text: "Exploramos el futuro de la comunicación voluntaria entre el cerebro y la IA, con la privacidad mental como principio.",
    primary: "Explorar la investigación",
    secondary: "Ver en GitHub",
    vizLabels: ["Lenguaje interior", "Consentimiento", "Mensaje intencional"],
    vizAlt:
      "Ilustración abstracta: muchos hilos finos y orgánicos convergen en una compuerta estrecha y salen de ella como líneas paralelas ordenadas.",
    scroll: "Desliza",
    beats: [
      "Por diseño, el lenguaje interior es privado.",
      "Solo un acto deliberado abriría el canal.",
      "A la IA solo llegaría lo que tú apruebes.",
    ],
    beatsLabel: "El diseño propuesto, en tres pasos",
  },
  vision: {
    eyebrow: "La visión",
    title: "Del lenguaje interior a la interacción.",
    statement: "No queremos que nadie escriba con un teclado mental.",
    paragraphs: [
      "Los deletreadores cerebro-ordenador piden a la persona que elija letras una a una. Eso es seleccionar con la atención: valioso, pero muy lejos de cómo pensamos en realidad.",
      "NeuroLink AI plantea otra pregunta: ¿pueden las palabras que nos decimos en silencio —nuestro lenguaje interior— interpretarse como comunicación digital intencional? Solo cuando la persona decide comunicarse, y nunca por defecto.",
    ],
    contrast: {
      not: {
        tag: "Referencia secundaria",
        title: "Deletrear con la atención",
        text: "Un deletreador P300 infiere a qué fila y columna iluminadas atiende la persona, carácter a carácter. Lo conservamos como referencia no invasiva, no como interfaz.",
        figure: "Esquema de un deletreador de matriz de letras con una fila y una columna resaltadas.",
      },
      yes: {
        tag: "Pregunta principal de investigación",
        quote: "Explícame qué es un agujero negro.",
        title: "Lenguaje interior",
        text: "Una frase dicha en silencio, para ti. ¿Podría llegar a ser un mensaje para una IA, solo cuando tú decidas deliberadamente que lo sea?",
      },
    },
    sequence: {
      title: "La interacción prevista",
      hint: "Cinco etapas. Elige una.",
      statusLabel: "Estado",
      disclaimer:
        "Esta secuencia es un diseño de investigación. NeuroLink AI no ha validado ninguna de estas etapas de extremo a extremo.",
      stages: {
        speech: {
          label: "Lenguaje interior",
          title: "Palabras que solo te dices a ti",
          text: "El lenguaje interior es el uso silencioso y voluntario del lenguaje: sin sonido, sin movimiento, sin letras que seleccionar. Ahí empieza la interacción y, por defecto, permanece privado.",
          status: "La pregunta de investigación",
        },
        signals: {
          label: "Señales neuronales",
          title: "Actividad medida en el cuero cabelludo",
          text: "El EEG de superficie registra pequeñas diferencias de voltaje producidas por grandes poblaciones de neuronas. La señal está mezclada espacialmente y es sensible a artefactos oculares, musculares y ambientales. No expone pensamientos arbitrarios.",
          status: "Medición establecida, límites estrictos",
        },
        decoding: {
          label: "Decodificación",
          title: "Primero, un vocabulario pequeño y etiquetado",
          text: "El primer experimento es deliberadamente acotado: clasificar cuatro palabras imaginadas en español, bajo consigna, en un conjunto público de EEG. El lenguaje libre es un objetivo científico a largo plazo, no una capacidad actual.",
          status: "Planificado · hito IS-01",
        },
        consent: {
          label: "Consentimiento",
          title: "Una palabra decodificada no es un permiso",
          text: "Cada propuesta se muestra en local, junto con su incertidumbre. La persona puede editarla, rechazarla o cancelar. Nada se envía solo por la confianza del clasificador: aprobar es un acto explícito e independiente.",
          status: "Principio de diseño · prototipo de software",
        },
        response: {
          label: "Respuesta de la IA",
          title: "A la IA solo llega el texto aprobado",
          text: "El asistente recibe el mensaje confirmado, nunca datos neuronales en bruto, y responde por los sentidos habituales: texto en pantalla o audio.",
          status: "Planificado · hito AI-01",
        },
      },
    },
  },
  privacy: {
    eyebrow: "Neural Privacy Firewall",
    title: "Tu mente. Tu permiso.",
    lead: "Los pensamientos privados deben seguir siendo privados. Hablar para uno mismo no es consentir.",
    paragraphs: [
      "Una persona puede hablar consigo misma sin querer contárselo a nadie. Por eso el sistema propuesto está bloqueado por defecto. Se abre solo tras una activación deliberada, decodifica en local una ventana breve, pide confirmación explícita, envía el texto aprobado y vuelve a bloquearse.",
      "Si algo falla —un tiempo agotado, un error, una conexión perdida—, el canal se cierra y no se transmite nada.",
    ],
    intent: {
  "title": "Pensar, percibir y comunicar no son lo mismo.",
  "intro": "El habla interna puede acompañar la lectura o la escritura. Una sensación también puede provocar palabras o imágenes mentales: estas experiencias se mezclan y no asumimos que el EEG las separe de forma fiable.",
  "items": [
    "Percepción: escuchar «arriba» o leer esa palabra no debe activar una orden. Oler algo y pensar en ello tampoco implica querer comunicarlo.",
    "Pensamiento privado: hablar contigo mismo, preparar una frase o imaginar una escena no autoriza su envío. No todo pensamiento se formula con palabras.",
    "Comunicación voluntaria: abrir el canal con un control explícito, formular un mensaje y confirmar el texto antes de enviarlo. Reconocer palabras no demuestra consentimiento."
  ],
  "status": "Propuesta NPF-02 · aún sin ejecutar. Compararemos las mismas palabras escuchadas, leídas, imaginadas en privado y dirigidas al asistente, además de controles no verbales y reposo. Mediremos falsas activaciones por hora y sensibilidad en participantes reservados.",
  "limit": "El piloto EEG actual no demostró rendimiento superior al azar (26,5 %; p = 0,46) y no evaluó esta distinción.",
  "link": "Ver condiciones, controles y criterios del experimento"
},
    sim: {
      tag: "Simulación de arquitectura",
      title: "Observa cómo cambia el camino",
      note: "Esta demostración reproduce la máquina de estados de software del repositorio. No lee ninguna señal neuronal. NeuroLink AI no ha desarrollado un detector neuronal de intención que funcione.",
      codeLink: "Ver privacy_gate.py",
      modeLabel: "Estado de la comunicación",
      modePrivate: "Privado",
      modeAuthorized: "Autorizado",
      diagramLabel: "Camino de la comunicación en el estado actual",
      nodes: {
        mind: "Lenguaje interior",
        gate: "Compuerta de privacidad",
        decoder: "Decodificación local",
        review: "Revisión y consentimiento",
        ai: "Asistente de IA",
      },
      boundary: "En el dispositivo · solo local",
      channel: "Solo texto aprobado",
      channelIdle: "No sale nada",
      readDecoding: "Decodificación de lenguaje",
      readLeaves: "Sale del dispositivo",
      statesLabel: "Estados del firewall",
      states: {
        LOCKED: {
          name: "Privado / Bloqueado",
          text: "El estado por defecto. No se ejecuta ninguna decodificación de lenguaje y nada sale del dispositivo.",
          decoding: "Desactivada",
          leaves: "Nada",
        },
        ARMED: {
          name: "Activación intencional",
          text: "La persona abre el canal deliberadamente con un control externo. Una palabra clave mental sigue siendo una hipótesis sin validar.",
          decoding: "En espera",
          leaves: "Nada",
        },
        DECODING: {
          name: "Decodificación local",
          text: "Se procesa en el dispositivo una ventana breve y acotada. Un tiempo agotado o un fallo vuelven a bloquear de inmediato.",
          decoding: "Local · ventana acotada",
          leaves: "Nada",
        },
        REVIEW: {
          name: "Revisión y consentimiento",
          text: "La propuesta se muestra en local con su incertidumbre. Aprobarla o rechazarla es decisión tuya, independiente de la confianza del decodificador.",
          decoding: "Ventana cerrada",
          leaves: "Nada",
        },
        SEND: {
          name: "Comunicación segura",
          text: "Solo se transmite el texto aprobado explícitamente. Los datos neuronales en bruto, nunca. Se borran los búferes y la compuerta se bloquea de nuevo.",
          decoding: "Ventana cerrada",
          leaves: "Solo texto aprobado",
        },
      },
      actions: {
        activate: "Activar deliberadamente",
        lock: "Cancelar y bloquear",
        approve: "Aprobar y enviar",
        reject: "Rechazar",
      },
      candidateLabel: "Mensaje propuesto",
      candidate: "arriba",
      candidateNote: "Cadena sintética de ejemplo: no es EEG decodificado.",
      autoLock: "Bloqueo automático en",
      seconds: "s",
      log: {
        title: "Registro de transiciones",
        note: "Solo estados, nunca contenido",
        start: "estado por defecto",
        external: "control externo",
        window: "ventana abierta",
        proposed: "propuesta generada",
        approved: "aprobación explícita",
        rejected: "rechazado · búferes borrados",
        cancelled: "cancelado · búferes borrados",
        timeout: "tiempo agotado · búferes borrados",
        relock: "enviado · búferes borrados",
      },
    },
    layers: {
      title: "Defensa en profundidad",
      intro:
        "Siete capas propuestas, del hardware a la auditoría. Ninguna se ha validado con datos neuronales reales.",
      items: [
        "Una desconexión física de privacidad con indicador de estado independiente, para un futuro dispositivo evaluado por profesionales.",
        "Un detector local de activación limitado a una tarea muy pequeña. Sin inferencia general del lenguaje interior mientras está bloqueado.",
        "Tiempos límite estrictos, cancelación inmediata y cierre ante cualquier fallo.",
        "Decodificadores de activación y de contenido separados, mínimo privilegio y búferes efímeros.",
        "Un consentimiento independiente de la confianza del decodificador.",
        "Funcionamiento sin conexión por defecto. Sin exportar EEG en bruto; las herramientas web no pueden leer los búferes neuronales.",
        "Auditoría mínima: transiciones y métricas agregadas, nunca un historial de pensamientos.",
      ],
      hardOffTitle: "Un bloqueo de software no es un interruptor físico",
      hardOff:
        "Un bloqueo que escucha una palabra clave mental sigue adquiriendo algo de señal mientras está encendido. Solo una desconexión física verificada —aún sin diseñar— ofrece una frontera de adquisición más fuerte.",
    },
    evidence: {
      tag: "Qué dice la evidencia",
      text: "Kunz y colaboradores demostraron la decodificación de lenguaje interior y un bloqueo por palabra clave mental en participantes con electrodos implantados. Una prueba en tiempo real con un participante registró un 98,75 % de acierto en la detección de la palabra clave. Eso no es una garantía de privacidad ni un resultado para el EEG de superficie no invasivo.",
      cite: "Kunz et al., Cell (2025)",
      spec: "Leer la especificación del firewall",
    },
  },
  research: {
    eyebrow: "Investigación",
    title: "Comprender la voz interior.",
    lead: "Seis líneas de investigación, apoyadas en ciencia publicada y explícitas sobre lo que aún no se ha demostrado.",
    notice:
      "NeuroLink AI no ha producido decodificación neuronal validada, ensayos con personas ni un dispositivo electrónico propio. Lo que sigue es un diseño de investigación y referencias a trabajos publicados por otros.",
    basedOn: "Se apoya en",
    cards: {
      decoding: {
        title: "Decodificación del lenguaje interior",
        text: "¿Puede el EEG registrado predecir un conjunto pequeño y cerrado de palabras imaginadas en ensayos y sesiones independientes? Empezamos con cuatro palabras en español, bajo consigna —arriba, abajo, derecha, izquierda—, de un conjunto de datos público.",
        facts: [
          { value: "10", label: "participantes" },
          { value: "3", label: "sesiones" },
          { value: "5.640", label: "ensayos" },
          { value: "4", label: "palabras imaginadas" },
        ],
        factsNote:
          "Cifras del conjunto de datos publicadas por Nieto et al. Describen los registros, no un resultado de NeuroLink AI.",
        cite: "Nieto et al., Scientific Data (2022)",
      },
      acquisition: {
        title: "Adquisición de señales EEG",
        text: "El EEG de superficie llega al software a través de electrodos, una etapa analógica y un convertidor. Estudiamos hardware abierto y de grado de investigación antes de plantear un diseño propio.",
        cite: "Documentación de hardware de OpenBCI",
      },
      processing: {
        title: "Procesamiento de señales neuronales",
        text: "Referencia, filtrado, rechazo de artefactos y segmentación en épocas: cada transformación se ajusta solo con datos de entrenamiento, y se inspeccionan los canales oculares y musculares en busca de factores de confusión.",
        cite: "MNE-Python",
      },
      classification: {
        title: "Clasificación con aprendizaje automático",
        text: "Primero, modelos interpretables: LDA, regresión logística, SVM, contrastados con etiquetas barajadas. Con cuatro clases equilibradas, el azar es el 25 %. Informaremos de la exactitud equilibrada, el macro-F1 y la abstención.",
        cite: "MOABB · cargador Nieto2022",
      },
      intent: {
        title: "Detección de la intención de comunicar",
        text: "¿Puede el EEG distinguir el lenguaje interior dirigido deliberadamente a un asistente del lenguaje interior privado? El conjunto público no tiene esas etiquetas. Hace falta un protocolo propio, con revisión ética, medido en falsos desbloqueos por hora.",
        cite: "Kunz et al., Cell (2025) · electrodos implantados",
      },
      privacy: {
        title: "Investigación en privacidad neuronal",
        text: "Una máquina de estados de cierre seguro —bloqueada por defecto, aprobación explícita, rebloqueo automático— está implementada junto al piloto EEG offline. Es solo software, probado con eventos sintéticos, y no lee EEG.",
        cite: "Recomendación de la UNESCO sobre la ética de la neurotecnología (2025)",
        code: "Código del prototipo",
      },
    },
    photos: {
      experiment: {
        alt: "Una participante con un gorro de electrodos de EEG, sentada ante una pantalla durante un experimento de interfaz cerebro-ordenador.",
        caption:
          "Un estudio de 2013 de control de cursor con EEG. No es un experimento de NeuroLink AI ni prueba la decodificación de lenguaje interior.",
      },
      cap: {
        alt: "Un gorro de EEG multicanal colocado sobre un modelo de demostración.",
        caption: "Un gorro de EEG de investigación sobre un modelo de demostración. No es nuestro equipo.",
      },
    },
    table: {
      title: "La evidencia, de un vistazo",
      lead: "Lo que la investigación publicada ha demostrado y lo que no puede inferirse de ella.",
      columns: ["Enfoque", "Demostrado en investigación", "No puede inferirse"],
      rows: [
        {
          approach: "EEG de superficie · habla imaginada",
          shown: "Clasificación en tareas restringidas y en condiciones experimentales.",
          limit: "Un dictado universal solo con el pensamiento.",
          cite: "Nieto et al. (2022)",
        },
        {
          approach: "Electrodos implantados · habla intentada",
          shown:
            "Síntesis de voz en tiempo real para un participante con ELA, con 256 microelectrodos implantados.",
          limit: "El mismo rendimiento con EEG de superficie.",
          cite: "Wairagkar et al., Nature (2025)",
        },
        {
          approach: "fMRI · decodificador semántico",
          shown:
            "Significado aproximado, con decodificadores entrenados individualmente y participantes que cooperan.",
          limit: "Un EEG portátil que extraiga lenguaje interior espontáneo.",
          cite: "Tang et al., Nature Neuroscience (2023)",
        },
        {
          approach: "Estimulación intracortical",
          shown: "Sensaciones táctiles artificiales limitadas en investigación clínica.",
          limit: "Cargar datos o respuestas complejas de una IA en un cerebro.",
          cite: "NIH Research Matters (2025)",
        },
      ],
      more: "Evidencia científica y límites",
    },
  },
  technology: {
    eyebrow: "Tecnología",
    title: "El sistema por dentro.",
    lead: "De los microvoltios en el cuero cabelludo a un mensaje que tú has aprobado: ocho etapas, cada una con una frontera definida.",
    chainLabel: "Arquitectura del sistema. Elige una etapa.",
    legendTitle: "Quién ha construido qué",
    domains: {
      analog: "Analógico",
      digital: "Digital",
      host: "Software",
      external: "Externo",
    },
    detail: {
      input: "Entra",
      output: "Sale",
      reference: "Referencia",
      status: "Estado",
    },
    stages: {
      electrodes: {
        label: "Adquisición EEG",
        short: "Electrodos",
        title: "Electrodos en el cuero cabelludo",
        text: "Los electrodos captan diferencias de voltaje producidas por la actividad conjunta de grandes poblaciones neuronales. La interfaz con la persona es un problema de diseño crítico para la seguridad: protección, corrientes de fuga y aislamiento exigen revisión profesional.",
        input: "Potenciales en el cuero cabelludo",
        output: "Señal analógica de bajo nivel · µV",
        reference: "Los registros de Nieto et al. usaron un BioSemi ActiveTwo: 128 canales de EEG + 8 de EOG/EMG a 1.024 Hz.",
        statusNote: "Usamos registros publicados. No tenemos hardware de electrodos propio.",
      },
      afe: {
        label: "Etapa analógica",
        short: "AFE",
        title: "Etapa analógica de bajo ruido",
        text: "La etapa de entrada amplifica señales de microvoltios con un amplificador de ganancia programable y rechaza la interferencia de modo común. Aquí se deciden el ruido, la impedancia de entrada y la protección: la lógica digital no puede sustituirla.",
        input: "Señal analógica de bajo nivel",
        output: "Señal analógica acondicionada",
        reference: "Texas Instruments ADS1299: una etapa de entrada para biopotenciales con amplificadores integrados. Un componente de referencia, no un esquema aprobado.",
        statusNote: "Estudiado solo a partir de documentación del fabricante.",
      },
      adc: {
        label: "ADC",
        short: "ADC",
        title: "Conversión analógico-digital",
        text: "Cada canal se muestrea simultáneamente y se convierte en palabras digitales. El formato de palabra, la temporización de dato listo y el recuento de muestras deben ser exactos, o todas las etapas posteriores heredan el error.",
        input: "Señal analógica acondicionada",
        output: "Muestras de 24 bits por SPI",
        reference: "ADS1299: 4, 6 u 8 canales, convertidor de 24 bits con muestreo simultáneo, interfaz SPI.",
        statusNote: "Estudiado solo a partir de documentación del fabricante.",
      },
      mcu: {
        label: "Microcontrolador",
        short: "MCU",
        title: "Microcontrolador y firmware",
        text: "El firmware gestiona el bus SPI, cuenta muestras, añade marcas de tiempo y empaqueta los datos para su transporte. Una FPGA es opcional, y solo si un requisito medido la justifica.",
        input: "Muestras SPI",
        output: "Tramas de muestras + marcadores de eventos",
        reference: "La OpenBCI Cyton combina un ADS1299 con un microcontrolador PIC32 y una radio. Nuestro único trabajo digital es un registro didáctico en SystemVerilog para valores sintéticos.",
        statusNote: "Plataforma de referencia estudiada; HDL didáctico en el repositorio.",
      },
      dsp: {
        label: "Procesamiento",
        short: "DSP",
        title: "Procesamiento de señal",
        text: "Re-referenciado, filtrado, rechazo de artefactos y segmentación en épocas. La normalización se ajusta solo con datos de entrenamiento para no contaminar la evaluación.",
        input: "Tramas de muestras + marcadores de eventos",
        output: "Épocas limpias y alineadas en el tiempo",
        reference: "Pila prevista: Python, MNE-Python, MOABB y BrainFlow cuando proceda.",
        statusNote: "Procesamiento offline implementado para IS-01. Adquisición en directo pendiente.",
      },
      decoder: {
        label: "Decodificador neuronal",
        short: "Decodificador",
        title: "Decodificador de investigación de lenguaje interior",
        text: "Un clasificador para un vocabulario pequeño y cerrado que entrega una propuesta con su incertidumbre, y que puede abstenerse. El autocompletado de un modelo de lenguaje nunca se presenta como decodificación neuronal.",
        input: "Épocas limpias",
        output: "Propuesta + incertidumbre",
        reference: "Modelos de base: LDA, regresión logística y SVM, evaluados en sesiones y sujetos reservados.",
        statusNote: "IS-01 (un participante): 26,5 %, p = 0,46. IS-02 (diez participantes, uno reservado cada vez): 26,31 %, p = 0,06. Sin evidencia de rendimiento superior al azar en ninguno.",
      },
      firewall: {
        label: "Firewall de privacidad",
        short: "Firewall",
        title: "Neural Privacy Firewall",
        text: "La compuerta envuelve al decodificador: bloqueada antes de decodificar, consentimiento explícito después. Ante cualquier fallo, se cierra. Solo puede pasar texto confirmado.",
        input: "Propuesta + incertidumbre",
        output: "Solo texto aprobado",
        reference: "Una máquina de estados en Python de cierre seguro, con pruebas unitarias y eventos sintéticos.",
        statusNote: "Solo software. La detección neuronal de intención no está implementada.",
      },
      ai: {
        label: "IA",
        short: "IA",
        title: "Asistente de IA",
        text: "El asistente recibe texto confirmado y devuelve una respuesta trazable en texto o audio. Puede empezar como un sustituto local determinista; un modelo externo es opcional y nunca ve EEG en bruto.",
        input: "Texto aprobado",
        output: "Respuesta en texto o audio",
        reference: "Las herramientas web están desactivadas por defecto; primero, solo lectura.",
        statusNote: "Planificado como hito AI-01.",
      },
    },
    hardware: {
      title: "Hardware de referencia, claramente etiquetado.",
      text: "Estudiamos diseños existentes antes de proponer los nuestros. Los componentes siguientes son referencias de terceros: ninguno es un producto de NeuroLink AI y ninguno se presume seguro para conectarlo a una persona.",
      photoAlt: "Una de las primeras placas de biosensores OpenBCI de 32 bits, fotografiada desde arriba.",
      photoCaption:
        "OpenBCI 32-bit ChipKIT v3, fotografiada en 2014. Una placa histórica de terceros, no hardware de NeuroLink AI.",
      specs: [
        {
          name: "Texas Instruments ADS1299",
          kind: "reference",
          rows: [
            ["Función", "Etapa analógica EEG + ADC"],
            ["Canales", "4 / 6 / 8"],
            ["Resolución", "24 bits, muestreo simultáneo"],
            ["Interfaz", "SPI"],
          ],
          link: "Documentación del producto",
        },
        {
          name: "OpenBCI Cyton",
          kind: "reference",
          rows: [
            ["Función", "Placa abierta de biosensores"],
            ["Etapa de entrada", "ADS1299"],
            ["Controlador", "Microcontrolador PIC32"],
            ["Enlace", "Módulo de radio"],
          ],
          link: "Especificaciones de Cyton",
        },
        {
          name: "sample_register.sv",
          kind: "prototype",
          rows: [
            ["Función", "Registro de muestras valid/ready"],
            ["Ancho", "24 bits, valores sintéticos"],
            ["Alcance", "Solo ejemplo didáctico"],
            ["Evidencia", "Sin prueba física"],
          ],
          link: "Ver el código HDL",
        },
      ],
      safetyTitle: "La seguridad de las personas va primero",
      safety:
        "Un módulo de evaluación o una placa de fabricación propia no son automáticamente seguros para conectarlos a una persona, ni siquiera con batería. No hemos diseñado hardware en contacto con pacientes, y el proyecto no implementa estimulación neuronal.",
      safetyLink: "Normas de seguridad y privacidad",
    },
  },
  tiara: {
    eyebrow: "Hardware colaborador",
    title: "Prometeo Tiara.",
    lead: "Una diadema EEG creada por Anticipation Technology. Estamos explorando una colaboración: su hardware para captar la señal, y nuestra capa de investigación y privacidad encima.",
    statusLabel: "Explorando una colaboración",
    photoAlt: "La diadema Prometeo Tiara sobre una mesa: una banda impresa en 3D, blanca y negra, con electrodos, delante de cajas blancas con la etiqueta Anticipation Technology.",
    photoCaption: "Fotografía cortesía de Anticipation Technology. Es su hardware, no un dispositivo de NeuroLink AI.",
    specTitle: "Qué es",
    specs: [
      ["Dispositivo", "Diadema EEG"],
      ["Fabricante", "Anticipation Technology"],
      ["Estructura", "Banda impresa en 3D"],
      ["Electrodos", "A lo largo de la banda, sobre la cabeza"],
      ["Conexión", "Bluetooth Low Energy"],
      ["Software", "Panel web en directo: potencia de las bandas delta, theta, alfa, beta y gamma"],
    ],
    demosTitle: "Lo que ha mostrado su creador",
    demos: [
      { title: "Bandas cerebrales en directo", text: "Las cinco bandas de frecuencia del EEG en tiempo real, junto a la señal en bruto." },
      { title: "Encender y apagar una luz", text: "Una bombilla en pantalla que cambia con la señal de la diadema." },
      { title: "Visuales que reaccionan", text: "Animaciones y partículas que responden a la señal que llega." },
    ],
    demosNote: "Según los vídeos de demostración de su creador. NeuroLink AI todavía no ha probado la diadema.",
    fitTitle: "Cómo podría encajar",
    fitText: "La diadema cubriría el inicio de la cadena, la captación. Encima irían el procesamiento, la investigación del decodificador y el Neural Privacy Firewall de NeuroLink AI.",
    fitSteps: [
      { label: "Prometeo Tiara", detail: "Electrodos · captación · Bluetooth", owner: "Anticipation Technology" },
      { label: "Procesamiento", detail: "Filtrado · artefactos · épocas", owner: "NeuroLink AI" },
      { label: "Firewall de privacidad", detail: "Bloqueado por defecto · consentimiento", owner: "NeuroLink AI" },
      { label: "IA", detail: "Solo texto aprobado", owner: "NeuroLink AI" },
    ],
    honestTitle: "Lo que todavía no hace",
    honest: [
      "Mide estados generales del cerebro a partir de la potencia de las bandas. No decodifica lenguaje interior: esa sigue siendo la pregunta abierta de NeuroLink AI.",
      "Los electrodos cerca de la frente también captan parpadeos y actividad muscular. Cualquier demo de control debe probarse frente a esos artefactos antes de decir que la mueve el cerebro.",
    ],
    safetyTitle: "Antes de que la lleve otra persona",
    safety:
      "Un dispositivo de fabricación propia en contacto con una persona necesita una revisión profesional de seguridad eléctrica. Grabar a voluntarios exige además consentimiento informado y cuidado con los datos: en la UE, el EEG es un dato de salud.",
    safetyLink: "Nuestras normas de seguridad y privacidad",
    site: "Anticipation Technology",
  },
  exchange: {
    eyebrow: "Comunicación bidireccional",
    title: "Dos sentidos. Dos problemas muy distintos.",
    lead: "Sacar un mensaje de la mente es una pregunta de investigación abierta. Recibir la respuesta ya tiene un camino seguro y cotidiano: tus sentidos.",
    diagramAlt:
      "Diagrama de dos caminos entre una persona y una IA: uno superior, de la persona a la IA a través de una compuerta de consentimiento, y otro inferior, de la IA a la persona mediante pantalla y audio.",
    person: "Persona",
    ai: "IA",
    gate: "Consentimiento",
    senses: "Pantalla · Audio",
    out: {
      tag: "Persona → IA",
      title: "Decodificar el lenguaje interior voluntario",
      text: "En investigación. Cada paso hacia fuera atraviesa una frontera que controla la persona.",
      steps: [
        {
          name: "Primero, un vocabulario cerrado",
          text: "Cuatro palabras imaginadas, bajo consigna, en registros de EEG publicados.",
          status: "planned",
        },
        {
          name: "Bloqueado por defecto",
          text: "No se decodifica nada hasta que el canal se abre deliberadamente.",
          status: "prototype",
        },
        {
          name: "Consentimiento explícito",
          text: "A la IA solo llega el texto que la persona ha aprobado.",
          status: "prototype",
        },
      ],
    },
    back: {
      tag: "IA → Persona",
      title: "Respuestas a través de los sentidos",
      text: "Las respuestas empiezan como texto y audio. Todo lo que vaya más allá es otra pregunta de investigación.",
      levels: [
        {
          name: "Pantalla y audio",
          text: "El punto de partida. Legible, repetible, interrumpible.",
          status: "planned",
        },
        {
          name: "Códigos táctiles externos",
          text: "Una posible línea independiente: unos pocos patrones de vibración para estados como sí, no o confirmar. No es lenguaje natural.",
          status: "optional",
        },
        {
          name: "Estimulación neuronal directa",
          text: "Investigación clínica regulada con dispositivos implantados. Fuera de este proyecto; solo revisión bibliográfica.",
          status: "reference",
        },
      ],
    },
    statement:
      "La transferencia directa al cerebro de conocimiento complejo generado por una IA no es una capacidad establecida.",
    statementNote:
      "Estudios clínicos con electrodos implantados han evocado sensaciones táctiles limitadas, como forma y movimiento. Eso no es transferir texto, recuerdos ni significado.",
    statementCite: "NIH Research Matters (2025)",
  },
  dreams: {
    "eyebrow": "Sueños y consciencia",
    "title": "Un mundo dentro de la mente.",
    "lead": "¿Podríamos explorar conscientemente una experiencia creada por completo por el cerebro?",
    "intro": "Los sueños ya producen experiencias inmersivas. En un sueño lúcido, además, sabes que estás soñando y a veces puedes influir en lo que ocurre. Diseñar un mundo estable y programable sigue siendo una pregunta abierta.",
    "reviewed": "Literatura revisada · 12 de noviembre de 2026",
    "scope": "Investigaciones publicadas por otros equipos. NeuroLink AI no ha realizado un experimento de sueño ni construido una interfaz de sueños.",
    "evidenceTitle": "Qué respalda la evidencia",
    "evidence": [
      {
        "label": "Demostrado en laboratorio",
        "title": "Diálogo limitado durante los sueños",
        "text": "En un estudio de 2021, seis de 36 participantes dieron 29 respuestas correctas durante sueño REM verificado, mediante movimientos oculares o señales musculares faciales. La comunicación fue intermitente, no una conversación continua.",
        "source": "Konkoly et al. · 2021"
      },
      {
        "label": "Influencia experimental",
        "title": "Sugerir un tema",
        "text": "Dormio utilizó indicaciones auditivas en la transición al sueño para influir en los temas relatados. Es incubación parcial de sueños, no la capacidad de escribir una escena o garantizar un sueño lúcido.",
        "source": "Haar Horowitz et al. · 2020"
      },
      {
        "label": "No demostrado",
        "title": "Un mundo interior programable",
        "text": "Estos estudios no demuestran cómo introducir una experiencia completa, leer libremente un sueño o crear una realidad externa compartida. Vivir una experiencia inmersiva y controlarla tecnológicamente con precisión son afirmaciones distintas.",
        "source": "Consulta las investigaciones y sus límites"
      }
    ],
    "articleTitle": "Sueños lúcidos, cuerpo y descanso",
    "articleHint": "Abre una pregunta para explorar la evidencia.",
    "questions": {
      "lucidity": {
        "title": "¿Los sueños lúcidos son reales y cómo podrían funcionar?",
        "paragraphs": [
          "Lucidez significa reconocer que estás soñando mientras el sueño continúa. No garantiza controlar la historia, las emociones o el despertar. En el laboratorio se combinan registros del sueño con señales oculares acordadas previamente para identificar episodios lúcidos.",
          "Un estudio de EEG de 2025 encontró diferencias de actividad y conectividad cerebral asociadas al sueño REM lúcido. Son correlatos de consciencia, no la demostración de un mecanismo único ni de un interruptor fiable de lucidez. Los artefactos oculares siguen siendo importantes al interpretar el EEG."
        ],
        "source": "Demirel et al. · Estudio de EEG, 2025"
      },
      "body": {
        "title": "¿La parálisis del sueño y el «viaje astral» son lo mismo?",
        "paragraphs": [
          "La parálisis del sueño es la incapacidad temporal para moverse o hablar al dormirse o despertar. Puede incluir una sensación vívida de presencia y resultar aterradora, aunque suele ser inofensiva. No es necesaria para tener sueños lúcidos.",
          "Una experiencia extracorporal puede sentirse convincente sin demostrar que la consciencia haya abandonado físicamente el cuerpo. En una paciente evaluada por epilepsia, la estimulación cerebral focal provocó repetidamente esa sensación. Esto apoya un papel de la integración de señales corporales, pero no explica todas esas experiencias."
        ],
        "source": "Blanke et al. · Caso de una paciente, 2002"
      },
      "rest": {
        "title": "¿Una experiencia inmersiva desgasta las neuronas?",
        "paragraphs": [
          "No hay evidencia establecida de que tener sueños lúcidos ocasionales desgaste o mate neuronas. Eso no prueba que inducirlos intensivamente carezca de riesgos: los efectos a largo plazo están poco estudiados y el esfuerzo mental o el cansancio no equivalen a daño neuronal.",
          "En un estudio breve con 355 participantes, la inducción exitosa no se asoció a peor calidad de sueño autoinformada. El estudio no midió daño neuronal. Las técnicas con despertares repetidos pueden alterar el descanso; también pueden aparecer pesadillas lúcidas y malestar. Los problemas persistentes de sueño merecen atención clínica."
        ],
        "source": "Aspy · Estudio de inducción, 2020"
      },
      "learning": {
        "title": "¿Se puede aprender a tener lucidez?",
        "paragraphs": [
          "Algunas técnicas aumentan la probabilidad de lucidez, pero ninguna promete control total cada noche. MILD utiliza la intención de recordar que estás soñando. Una revisión sistemática encontró resultados favorables, con limitaciones en la evidencia.",
          "Cuidar el descanso tiene prioridad sobre inducir sueños. Este artículo no propone privación de sueño, parálisis deliberada, medicación ni estimulación cerebral. La parálisis frecuente y angustiante, el miedo a dormir o el cansancio diurno persistente son motivos para pedir orientación profesional."
        ],
        "source": "Tan y Fan · Revisión sistemática, 2023"
      }
    },
    "futureTitle": "Una pregunta de investigación para NeuroLink AI",
    "future": "Un posible estudio futuro podría combinar la identificación de fases del sueño, una señal ocular acordada para indicar lucidez y una pregunta auditiva sencilla, midiendo respuestas correctas, despertares y somnolencia al día siguiente. Requeriría un protocolo independiente, supervisión adecuada y consentimiento; no es una función implementada ni parte del piloto EEG de palabras imaginadas.",
    "privacy": "Consentir un estudio acotado del sueño no autoriza a registrar o transmitir contenido onírico privado. Cualquier trabajo futuro necesitaría límites explícitos de registro, minimización de datos y un proceso claro para retirar el consentimiento.",
    "sourcesTitle": "Consulta las fuentes",
    "sources": {
      "dialogue": "Diálogo limitado en REM · Konkoly et al., 2021",
      "incubation": "Incubación de sueños · Haar Horowitz et al., 2020",
      "neural": "Correlatos EEG de lucidez · Demirel et al., 2025",
      "body": "Sensaciones extracorporales · Blanke et al., 2002",
      "rest": "Inducción y calidad del sueño · Aspy, 2020",
      "induction": "Técnicas de inducción · Tan y Fan, 2023",
      "paralysis": "Parálisis del sueño · Información del NHS"
    },
    "document": "Leer la nota de investigación completa"
  },
  roadmap: {
    eyebrow: "Hoja de ruta",
    title: "Construir la conexión.",
    lead: "Siete objetivos, cada uno con su criterio de evidencia. Un hito se completa cuando existe su evidencia, no cuando existe un diagrama.",
    legend: "Cómo leerla",
    deliverable: "Entregable",
    gate: "Criterio de evidencia",
    items: [
      {
        id: "IS-00",
        title: "Fundamentos científicos",
        deliverable: "Bibliografía, conjuntos de datos, licencias y protocolo experimental.",
        gate: "Una especificación documentada y reproducible.",
        note: "La especificación y las fuentes están publicadas en este repositorio.",
      },
      {
        id: "IS-01 · IS-02",
        title: "Experimentos de EEG con lenguaje interior",
        deliverable:
          "Clasificación en cuatro clases de palabras imaginadas en español con los registros de Nieto et al.; después, pruebas de generalización y de artefactos.",
        gate: "Exactitud equilibrada y macro-F1 en sujetos y sesiones reservados, con controles negativos.",
        note: "IS-01 (un participante): 26,5 %, p = 0,46. IS-02 (diez participantes, uno reservado cada vez): 26,31 %, p = 0,06. Sin evidencia de rendimiento superior al azar en ninguno.",
      },
      {
        id: "NPF-01",
        title: "Neural Privacy Firewall",
        deliverable: "Una máquina de estados de privacidad en software, de cierre seguro.",
        gate: "Ningún mensaje sin aprobar sale en las pruebas.",
        note: "La máquina de estados y sus pruebas unitarias están en el repositorio, con eventos sintéticos. No está conectada a ninguna señal neuronal.",
      },
      {
        id: "NPF-02",
        title: "Investigación en detección de intención",
        deliverable: "Distinguir la activación intencional del pensamiento privado.",
        gate: "Datos propios con revisión ética; falsos desbloqueos por hora.",
        note: "Protocolo NPF-02 propuesto, sin ejecutar. Nieto2022 no contiene las etiquetas de intención necesarias.",
      },
      {
        id: "AI-01",
        title: "Integración con la IA",
        deliverable: "Una propuesta confirmada llega a un asistente local.",
        gate: "Pruebas de procedencia, permiso del usuario y cancelación.",
        note: "Empieza solo cuando existan confirmación independiente y cancelación.",
      },
      {
        id: "FB-01",
        title: "Retroalimentación sensorial",
        deliverable: "Respuestas en texto y voz; códigos táctiles externos opcionales.",
        gate: "Métricas de comprensión y de tiempos.",
        note: "Primero pantalla y audio. Sin estimulación neuronal.",
      },
      {
        id: "NET-01",
        title: "Integración opcional con Internet",
        deliverable: "Consultas web a partir de mensajes aprobados explícitamente.",
        gate: "Herramientas de solo lectura, con mínimo privilegio y confirmación.",
        note: "Secundario. No debe ocultar las limitaciones del decodificador.",
      },
    ],
    hardware: {
      title: "Línea paralela de hardware",
      note: "El repositorio contiene un módulo HDL didáctico y su banco de pruebas para H1; aún no se ha registrado como evidencia ninguna ejecución en simulador.",
      items: [
        { id: "H0", text: "Requisitos de adquisición: AFE, ADC, MCU." },
        { id: "H1", text: "Banco de pruebas digital sintético." },
        { id: "H2", text: "Interruptor físico de privacidad e indicador de estado." },
        { id: "H3", text: "Revisión de EEG comercial y ensayos de banco." },
        { id: "H4", text: "FPGA / Verilog, solo si las mediciones lo justifican." },
      ],
    },
    link: "Hoja de ruta completa",
  },
  open: {
    eyebrow: "Investigación abierta",
    title: "Abierto por diseño.",
    lead: "NeuroLink AI se desarrolla en público: la documentación, el razonamiento, los límites y el progreso.",
    text: "Lee las especificaciones, cuestiona los supuestos, ejecuta las pruebas. Si alguna afirmación de esta página no está respaldada por un documento del repositorio, queremos saberlo.",
    cta: "Ver en GitHub",
    links: {
      repository: { title: "Repositorio", text: "Código, incidencias e historial" },
      docs: { title: "Documentación", text: "Empieza aquí, según tu perfil" },
      firewall: { title: "Neural Privacy Firewall", text: "Especificación y límites" },
      electronics: { title: "Electrónica", text: "Cadena de señal y seguridad" },
      references: { title: "Referencias científicas", text: "Fuentes primarias y datos" },
      prototype: { title: "Prototipo de la compuerta", text: "Código Python y pruebas" },
      diagrams: { title: "Diagramas de ingeniería", text: "Fuentes Mermaid editables" },
      provenance: { title: "Procedencia de imágenes", text: "Licencias y atribución" },
    },
  },
  footer: {
    statement:
      "Un proyecto de investigación independiente. No es un dispositivo médico ni un producto. No se ha validado ninguna decodificación neuronal, ensayo con personas ni hardware propio.",
    credits: "Las fotografías son obras de terceros, mostradas con atribución bajo sus licencias Creative Commons.",
    creditsLink: "Créditos y fuentes de las fotografías",
    brandLink: "Guía de estilo de la marca",
    top: "Volver arriba",
  },
};
