# IS-02 — evaluación entre participantes (plan congelado)

[English](../en/research/is02-plan.md)

**Ejecutado el 2026-12-10 en el commit de congelación: [informe](../../experiments/is02/reports/loso-10.md) (inglés).** p principal = 0,06; sin evidencia de transferencia entre personas.

**Estado al congelar (2026-12-10): CONGELADO antes de la ejecución.** El responsable del proyecto aprobó las opciones propuestas. Este archivo y el [bloqueo del dataset, el runner y los tests](../../experiments/is02/) se publicaron antes de ajustar ningún modelo con etiquetas reales. Hasta este commit solo se había hecho lo siguiente: descargar y verificar por checksum los 30 archivos bloqueados, extraer características, la auditoría de eventos de más abajo y un ensayo de todo el pipeline con **etiquetas barajadas**. El bloqueo y la auditoría los preparó y comprobó el asistente de IA del proyecto; no han tenido revisión independiente.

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
4. **Participante 3.** El código de procesamiento de los autores ([`AdHoc_modification.py`](https://github.com/N-Nieto/Inner_Speech_Dataset/blob/3bd761aa4544b612352a52bae5094be75ba238c8/Python_Processing/lib/AdHoc_modification.py)) indica que en la sesión 1 este participante realizó la condición visualizada en lugar de habla interna en las filas 80–119 de su tabla de eventos de 200 filas, y las reetiqueta. Esas filas son el segundo bloque de habla interna. Un ensayo de esa sesión carece de marcador de inicio: los autores lo reconstruyen y nosotros lo excluimos, así que la numeración se desplaza una fila. Por eso la regla selecciona «el segundo bloque de habla interna de sub-03/ses-01» (40 ensayos) y se niega a ejecutarse si la estructura de bloques no es la documentada. Junto al resultado principal se publica un análisis de sensibilidad sin el participante 3.

## Análisis principal

- **Estimando:** exactitud equilibrada en participantes reservados, cuatro clases, azar 25 %.
- **Estadístico:** media no ponderada de la exactitud equilibrada por participante (cada persona cuenta una vez, tenga los ensayos que tenga).
- **Contraste:** permutaciones de etiquetas dentro de cada bloque participante/sesión/condición con reajuste completo del pipeline; p = (1 + nulos ≥ observado) / (B + 1); unilateral; α = 0,05; semilla 20261210; **B = 999**.
- **Se publica sea cual sea el resultado:** la puntuación de cada participante, la matriz de confusión agrupada, macro-F1, pérdida logarítmica y Brier, la tabla de auditoría y todos los controles.

Solo este análisis respalda una afirmación. Que un participante puntúe alto no es un hallazgo; tampoco lo es que un control puntúe más o menos que el EEG.

## Cómo se leerán los resultados

| Resultado | Qué diremos |
| --- | --- |
| p ≥ 0,05 | No hay evidencia de que este baseline se transfiera entre personas. No demuestra que sea imposible. |
| p < 0,05 y controles cerca del azar | Evidencia débil de información transferible en una tarea cerrada de cuatro palabras; hacen falta replicación y un análisis de artefactos antes de afirmar nada más. |
| p < 0,05 y controles EOG/EMG o de pista también claramente sobre el azar | La puntuación no puede atribuirse al habla interna. Se publica como hallazgo de confusión. |

En todos los casos: cuatro palabras indicadas en un laboratorio no son habla interna libre, y nada de esto valida la detección de intención, una contraseña mental ni un firewall de privacidad (eso es NPF-02, que necesita sus propios datos).

## Decisiones cerradas al congelar

1. **Permutaciones.** El ensayo con etiquetas barajadas tardó 67 s para 8 permutaciones de cuatro contrastes en 4 núcleos. B = 999 para el contraste principal; 199 para cada contraste de control.
2. **Controles «claramente sobre el azar».** Los clasificadores de solo EOG, solo EMG y EEG en la ventana de la pista reciben el mismo contraste por permutación (199 permutaciones, misma semilla y bloques). Un control cuenta como superior al azar cuando su p < 0,05, sin corrección. Estos tres contrastes son descriptivos: deciden qué fila de la tabla anterior se aplica y no respaldan ninguna afirmación propia. Las condiciones pronunciada y visualizada se publican solo como puntuaciones.
3. **Estandarización por participante**: se incluye solo como puntuación exploratoria, sin contraste, indicando que usa datos sin etiquetas del participante reservado.
4. **Sensibilidad sin el participante 3**: solo puntuación, sin contraste.
5. **Datos.** 30 archivos en bruto, 19.624.683.765 bytes; cada uno se descarga, se verifica con MD5, se reduce a características por ensayo y se borra. Las características quedan en local y no se publican.
6. **Una única ejecución.** El runner se niega a sobrescribir su salida. Si una ejecución falla antes de escribir, se repite el mismo commit con la misma semilla; el resultado es determinista. Cualquier cambio de características, modelo o reglas es un experimento nuevo con otro identificador.

## Auditoría de eventos (calculada antes de congelar; solo recuentos)

| | Ensayos |
| --- | ---: |
| Secuencias completas aceptadas | 5.616 |
| Excluidos por secuencia incompleta | 20 |
| Habla interna tras la corrección del participante 3 | 2.228 |
| Pronunciada | 1.120 |
| Visualizada (incluye 40 reetiquetados) | 2.268 |

La documentación del dataset indica 5.640 ensayos; los 4 restantes no tienen marcador de clase en el registro en bruto y no pueden etiquetarse. Los tres archivos de sub-01 reproducen exactamente la auditoría de IS-01 (500 aceptados, 200 de habla interna). Los recuentos por archivo están en el informe.

## Fuera de alcance

Nuevos registros, cualquier dispositivo, transferencia entre días, calibración o políticas de abstención, falsas activaciones por hora, y conectar cualquier modelo a la web, a una red o al privacy gate.

[Hoja de ruta](roadmap.md) · [Datasets](inner-speech-datasets.md) · [Métodos de IS-01](../../experiments/is01/README.md)
