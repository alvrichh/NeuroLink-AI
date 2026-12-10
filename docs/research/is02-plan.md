# IS-02 — evaluación entre participantes (borrador del plan)

[English](../en/research/is02-plan.md)

**Estado (2026-12-10): borrador en revisión. Sin ejecutar. No se ha descargado ningún dato, no se ha ajustado ningún modelo y no existe ningún resultado.** Nada de este documento puede presentarse como evidencia. El plan solo será vinculante cuando se cierren las decisiones abiertas, se revise un bloqueo del dataset y este archivo se marque como *congelado* en un commit **anterior** a cualquier cálculo de puntuaciones.

## Por qué es el siguiente paso

El [piloto IS-01](../../experiments/is01/reports/pilot-sub01.md) ajustó y evaluó dentro de una sola persona en un único día de registro: exactitud equilibrada agrupada del 26,5 %, p=0,46 por permutación, sin evidencia de rendimiento superior al azar. No permite decir nada sobre otras personas. IS-02 plantea una pregunta más acotada y falsable:

> Con el pipeline de IS-01 sin cambios, ¿un modelo ajustado con algunos participantes de Nieto2022 clasifica por encima del azar las cuatro palabras imaginadas de un participante que nunca ha visto?

Un resultado nulo es probable y útil. Se publicaría igual que IS-01.

## Qué se mantiene idéntico a IS-01

Reutilizar las decisiones del piloto elimina los grados de libertad que podrían ajustarse después de ver los datos.

| Elemento | Decisión fija |
| --- | --- |
| Dataset | OpenNeuro ds003626 2.1.2, BDF BioSemi en bruto, mismo commit que el bloqueo de IS-01 |
| Ensayos | Marcador de condición 22 (habla interna); secuencia 42 → clase → 44 → 45; mismas tolerancias temporales |
| Ventana | [0,5, 2,5) s tras el marcador 44 |
| Características | 128 canales EEG, referencia de orejas enlazadas, log-potencia Welch en 4–8, 8–13 y 13–30 Hz (384 características) |
| Modelo | StandardScaler → regresión logística balanceada, C=1; sin ajuste, sin selección de características, sin ICA |
| Controles | Baseline de clase mayoritaria, solo EOG, solo EMG, EEG en la ventana de la pista, condiciones pronunciada y visualizada |
| Privacidad | Solo se publican recuentos y métricas agregadas; EEG en bruto, características, predicciones y modelos quedan en local |

## Qué cambia

1. **Unidad de generalización.** Leave-one-subject-out: cada fold reserva *todas* las sesiones de un participante. El escalado y el clasificador se ajustan solo con los demás participantes.
2. **Bloqueo del dataset.** Un nuevo `dataset-lock.json` con los archivos BDF de habla interna de todos los participantes, con tamaños, hashes MD5 e identificadores de versión de S3 tomados del commit fijado. El bloqueo de IS-01 no se modifica.
3. **Auditoría de eventos de cada archivo.** La tabla de ensayos aceptados y rechazados y de recuentos de eventos se genera y revisa para todos los participantes antes de ajustar ningún modelo. Las secuencias incompletas o mal formadas se excluyen; nunca se reconstruyen.
4. **Participante 3.** Los autores del dataset documentan correcciones de condición para este participante. Deben leerse en la fuente primaria, anotarse en el bloqueo y aplicarse mediante una regla explícita y probada. Junto al resultado principal se publica un análisis de sensibilidad sin el participante 3.

## Análisis principal

- **Estimando:** exactitud equilibrada en participantes reservados, cuatro clases, azar 25 %.
- **Estadístico:** media no ponderada de la exactitud equilibrada por participante (cada persona cuenta una vez, tenga los ensayos que tenga).
- **Contraste:** permutaciones de etiquetas dentro de cada bloque participante/sesión/condición con reajuste completo del pipeline; p = (1 + nulos ≥ observado) / (B + 1); unilateral; α = 0,05 (propuesta, por confirmar); semilla fija registrada en el plan congelado.
- **Se publica sea cual sea el resultado:** la puntuación de cada participante, la matriz de confusión agrupada, macro-F1, pérdida logarítmica y Brier, la tabla de auditoría y todos los controles.

Solo este análisis respalda una afirmación. Que un participante puntúe alto no es un hallazgo; tampoco lo es que un control puntúe más o menos que el EEG.

## Cómo se leerán los resultados

| Resultado | Qué diremos |
| --- | --- |
| p ≥ 0,05 | No hay evidencia de que este baseline se transfiera entre personas. No demuestra que sea imposible. |
| p < 0,05 y controles cerca del azar | Evidencia débil de información transferible en una tarea cerrada de cuatro palabras; hacen falta replicación y un análisis de artefactos antes de afirmar nada más. |
| p < 0,05 y controles EOG/EMG o de pista también claramente sobre el azar | La puntuación no puede atribuirse al habla interna. Se publica como hallazgo de confusión. |

En todos los casos: cuatro palabras indicadas en un laboratorio no son habla interna libre, y nada de esto valida la detección de intención, una contraseña mental ni un firewall de privacidad (eso es NPF-02, que necesita sus propios datos).

## Decisiones abiertas (a cerrar antes de congelar)

1. **Número de permutaciones B.** IS-01 usó 199. Un B mayor afina el valor p pero multiplica el tiempo de cálculo por el número de folds. Propuesta: medir un reajuste completo con el volumen real de datos sin mirar puntuaciones y fijar B después.
2. **Presupuesto de disco y memoria.** El catálogo de NEMAR indica 24,6 GB para todo el dataset y todas las condiciones; el tamaño exacto del subconjunto de habla interna saldrá del nuevo bloqueo.
3. **Análisis secundario: estandarización por participante.** Estandarizar las características de un participante reservado con sus propias estadísticas sin etiquetas es una opción para la transferencia entre sujetos, pero utiliza datos del participante de prueba. Propuesta: mantener como principal el escalado estricto solo con entrenamiento y publicar la alternativa como resultado exploratorio claramente etiquetado, o descartarla.
4. **Regla de parada.** Una única ejecución del plan congelado. Cualquier cambio posterior de características o modelo es un experimento nuevo con otro identificador, no una repetición de IS-02.

## Fuera de alcance

Nuevos registros, cualquier dispositivo, transferencia entre días, calibración o políticas de abstención, falsas activaciones por hora, y conectar cualquier modelo a la web, a una red o al privacy gate.

[Hoja de ruta](roadmap.md) · [Datasets](inner-speech-datasets.md) · [Métodos de IS-01](../../experiments/is01/README.md)
