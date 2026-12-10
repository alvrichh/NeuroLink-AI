import type { Locale } from "./links.ts";

/**
 * IS-02 across-participant run, measured values. Copied from
 * `experiments/is02/reports/loso-10.json`; `is02.test.ts` fails if they differ.
 * {placeholders} in the copy below are filled from these values.
 */
export type Is02Id = "innerEeg" | "innerEog" | "innerEmg" | "cueEeg" | "pronouncedEeg" | "visualizedEeg" | "withoutS03" | "withinStd";

export const is02Analyses: { id: Is02Id; source: string; n: number; meanAccuracy: number; pValue: number | null; permutations: number; primary?: true }[] = [
  { id: "innerEeg", source: "inner/eeg", n: 2228, meanAccuracy: 0.2631, pValue: 0.06, permutations: 999, primary: true },
  { id: "innerEog", source: "inner/eog", n: 2228, meanAccuracy: 0.2369, pValue: 0.91, permutations: 199 },
  { id: "innerEmg", source: "inner/emg", n: 2228, meanAccuracy: 0.2528, pValue: 0.375, permutations: 199 },
  { id: "cueEeg", source: "inner/cue_eeg", n: 2228, meanAccuracy: 0.2782, pValue: 0.01, permutations: 199 },
  { id: "pronouncedEeg", source: "pronounced/eeg", n: 1120, meanAccuracy: 0.2649, pValue: null, permutations: 0 },
  { id: "visualizedEeg", source: "visualized/eeg", n: 2268, meanAccuracy: 0.2527, pValue: null, permutations: 0 },
  { id: "withoutS03", source: "sensitivity/inner_eeg_without_sub-03", n: 2049, meanAccuracy: 0.2616, pValue: null, permutations: 0 },
  { id: "withinStd", source: "exploratory/inner_eeg_within_participant_standardization", n: 2228, meanAccuracy: 0.2634, pValue: null, permutations: 0 },
];

/** Primary model, one value per held-out participant. */
export const is02Participants = [
  { participant: "01", n: 200, balancedAccuracy: 0.3050 },
  { participant: "02", n: 239, balancedAccuracy: 0.2513 },
  { participant: "03", n: 179, balancedAccuracy: 0.2893 },
  { participant: "04", n: 240, balancedAccuracy: 0.3042 },
  { participant: "05", n: 239, balancedAccuracy: 0.2419 },
  { participant: "06", n: 215, balancedAccuracy: 0.2925 },
  { participant: "07", n: 239, balancedAccuracy: 0.2626 },
  { participant: "08", n: 200, balancedAccuracy: 0.2250 },
  { participant: "09", n: 238, balancedAccuracy: 0.1961 },
  { participant: "10", n: 239, balancedAccuracy: 0.2633 },
];

export const is02 = {
  alpha: 0.05,
  nullMean: 0.2497,
  nullQuantile95: 0.2638,
  logLoss: 2.2124,
  accepted: 5616,
  excluded: 20,
  innerTrials: 2228,
  relabelled: 40,
  files: 30,
};

type Is02Copy = {
  label: string;
  title: string;
  note: string;
  analysis: Record<Is02Id, string>;
  primaryTag: string;
  trials: string;
  chance: string;
  axis: string;
  notTested: string;
  verdictTitle: string;
  verdict: string;
  stats: { p: string; pNote: string; mean: string; meanNote: string; cue: string; cueNote: string };
  participantsTitle: string;
  participantsNote: string;
  participant: string;
  dataNote: string;
};

export const is02Copy: Record<Locale, Is02Copy> = {
  en: {
    label: "Measured · public EEG · ten participants · plan frozen before the run",
    title: "IS-02: balanced accuracy on people the model never saw",
    note: "Mean of ten held-out participants, four classes. Only the first row supports a claim. The three control tests are descriptive, uncorrected, and decide how the first row is read; rows without a p-value were not tested.",
    analysis: {
      innerEeg: "Inner speech · EEG",
      innerEog: "Inner speech · EOG only",
      innerEmg: "Inner speech · EMG only",
      cueEeg: "Inner speech · EEG during the visual cue",
      pronouncedEeg: "Pronounced speech · EEG",
      visualizedEeg: "Visualized condition · EEG",
      withoutS03: "Sensitivity · without participant 3",
      withinStd: "Exploratory · per-participant standardization",
    },
    primaryTag: "Primary",
    trials: "trials",
    chance: "Chance 25%",
    axis: "Mean balanced accuracy of held-out participants, scale from 0% to 40%",
    notTested: "not tested",
    verdictTitle: "What the test says",
    verdict: "No evidence that this baseline transfers across people. That is not proof that it never can.",
    stats: {
      p: "Permutation p-value, primary",
      pNote: "{permutations} permutations with full refits. The threshold fixed in advance was {alpha}; a value just above it is not “almost significant”.",
      mean: "Mean of ten participants",
      meanNote: "Null mean {nullMean}, 95th percentile of the null {nullQuantile95}. Three participants score below chance.",
      cue: "Cue-window control",
      cueNote: "EEG recorded while the direction cue (an arrow) is on screen classifies above chance (p = {cueP}, descriptive). It is stimulus-locked activity whose source was not tested, and the kind of shortcut any later positive result would have to rule out.",
    },
    participantsTitle: "Primary model by held-out participant",
    participantsNote: "Each person is predicted by a model fitted on the other nine. Ten people from one dataset do not give a population interval, and a single participant above 25% is not a finding.",
    participant: "Participant",
    dataNote: "{files} recordings, {accepted} complete trials accepted, {excluded} excluded for incomplete markers and none reconstructed; {innerTrials} inner-speech trials after the dataset authors' correction for participant 3 ({relabelled} trials). Prepared and checked by the project's AI assistant; not independently reviewed.",
  },
  es: {
    label: "Medido · EEG público · diez participantes · plan congelado antes de ejecutar",
    title: "IS-02: exactitud equilibrada en personas que el modelo nunca vio",
    note: "Media de diez participantes reservados, cuatro clases. Solo la primera fila respalda una afirmación. Los tres contrastes de control son descriptivos, sin corrección, y deciden cómo se lee la primera fila; las filas sin valor p no se contrastaron.",
    analysis: {
      innerEeg: "Habla interna · EEG",
      innerEog: "Habla interna · solo EOG",
      innerEmg: "Habla interna · solo EMG",
      cueEeg: "Habla interna · EEG durante la pista visual",
      pronouncedEeg: "Habla pronunciada · EEG",
      visualizedEeg: "Condición visualizada · EEG",
      withoutS03: "Sensibilidad · sin el participante 3",
      withinStd: "Exploratorio · estandarización por participante",
    },
    primaryTag: "Principal",
    trials: "ensayos",
    chance: "Azar 25 %",
    axis: "Media de la exactitud equilibrada de los participantes reservados, escala de 0 % a 40 %",
    notTested: "sin contraste",
    verdictTitle: "Qué dice el contraste",
    verdict: "No hay evidencia de que este baseline se transfiera entre personas. Eso no demuestra que sea imposible.",
    stats: {
      p: "Valor p por permutación, principal",
      pNote: "{permutations} permutaciones con reajuste completo. El umbral fijado de antemano era {alpha}; un valor justo por encima no es «casi significativo».",
      mean: "Media de diez participantes",
      meanNote: "Media nula {nullMean}, percentil 95 de la distribución nula {nullQuantile95}. Tres participantes puntúan por debajo del azar.",
      cue: "Control de la ventana de la pista",
      cueNote: "El EEG registrado mientras la pista de dirección (una flecha) está en pantalla clasifica por encima del azar (p = {cueP}, descriptivo). Es actividad ligada al estímulo cuyo origen no se contrastó, y el tipo de atajo que cualquier resultado positivo posterior tendría que descartar.",
    },
    participantsTitle: "Modelo principal por participante reservado",
    participantsNote: "Cada persona se predice con un modelo ajustado con las otras nueve. Diez personas de un mismo dataset no dan un intervalo poblacional, y un participante aislado por encima del 25 % no es un hallazgo.",
    participant: "Participante",
    dataNote: "{files} registros, {accepted} ensayos completos aceptados, {excluded} excluidos por marcadores incompletos y ninguno reconstruido; {innerTrials} ensayos de habla interna tras la corrección de los autores del dataset para el participante 3 ({relabelled} ensayos). Preparado y comprobado por el asistente de IA del proyecto; sin revisión independiente.",
  },
};
