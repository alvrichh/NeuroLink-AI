import type { Locale } from "./links.ts";

/**
 * IS-01 pilot, measured values.
 *
 * Every number here is copied from
 * `experiments/is01/reports/pilot-sub01.json`; `pilot.test.ts` fails if the
 * two ever disagree. The figure takes all its numbers from here ({placeholders}
 * in the copy are filled from these values); the article prose in `pages.ts`
 * is written by hand and is not covered by that test.
 */
export const CHANCE = 0.25;

export type AnalysisId = "innerEeg" | "majority" | "innerEog" | "innerEmg" | "cueEeg" | "pronouncedEeg" | "visualizedEeg";

export const analyses: { id: AnalysisId; source: string; n: number; balancedAccuracy: number; macroF1: number; primary?: true }[] = [
  { id: "innerEeg", source: "inner/eeg:pooled", n: 200, balancedAccuracy: 0.265, macroF1: 0.2637, primary: true },
  { id: "majority", source: "inner/eeg:majority", n: 200, balancedAccuracy: 0.25, macroF1: 0.1 },
  { id: "innerEog", source: "inner/eog:pooled", n: 200, balancedAccuracy: 0.285, macroF1: 0.2801 },
  { id: "innerEmg", source: "inner/emg:pooled", n: 200, balancedAccuracy: 0.275, macroF1: 0.2624 },
  { id: "cueEeg", source: "inner/cue_eeg:pooled", n: 200, balancedAccuracy: 0.21, macroF1: 0.2097 },
  { id: "pronouncedEeg", source: "pronounced/eeg:pooled", n: 100, balancedAccuracy: 0.33, macroF1: 0.3233 },
  { id: "visualizedEeg", source: "visualized/eeg:pooled", n: 200, balancedAccuracy: 0.315, macroF1: 0.3142 },
];

/** Primary model, one value per held-out session. */
export const sessions = [
  { session: "01", n: 80, balancedAccuracy: 0.3 },
  { session: "02", n: 80, balancedAccuracy: 0.2625 },
  { session: "03", n: 40, balancedAccuracy: 0.2 },
];

export const primary = {
  sessionMean: 0.2542,
  permutations: 199,
  pValue: 0.46,
  nullMean: 0.2499,
  logLoss: 2.8772,
  uniformLogLoss: 1.3863, // ln 4, not a measurement
  labels: ["arriba", "abajo", "derecha", "izquierda"],
  /** Rows are true labels, columns are predictions. Counts. */
  confusion: [
    [13, 15, 12, 10],
    [16, 15, 8, 11],
    [17, 14, 9, 10],
    [10, 17, 7, 16],
  ],
};

type PilotCopy = {
  label: string;
  title: string;
  note: string;
  analysis: Record<AnalysisId, string>;
  primaryTag: string;
  trials: string;
  chance: string;
  axis: string;
  sessionsTitle: string;
  sessionsNote: string;
  session: string;
  statTitle: string;
  stats: { p: string; pNote: string; mean: string; meanNote: string; logLoss: string; logLossNote: string };
  matrixTitle: string;
  matrixNote: string;
  trueLabel: string;
  predicted: string;
  tableTitle: string;
  columns: [string, string, string, string];
};

export const pilotCopy: Record<Locale, PilotCopy> = {
  en: {
    label: "Measured · public EEG · one participant",
    title: "Balanced accuracy by analysis",
    note: "Held-out sessions, four classes. Only the inner-speech EEG model was tested against chance; differences between rows were not tested and must not be read as rankings.",
    analysis: {
      innerEeg: "Inner speech · EEG",
      majority: "Training-majority baseline",
      innerEog: "Inner speech · EOG only",
      innerEmg: "Inner speech · EMG only",
      cueEeg: "Inner speech · EEG during the visual cue",
      pronouncedEeg: "Pronounced speech · EEG",
      visualizedEeg: "Visualized condition · EEG",
    },
    primaryTag: "Primary",
    trials: "trials",
    chance: "Chance 25%",
    axis: "Balanced accuracy, scale from 0% to 40%",
    sessionsTitle: "Primary model by held-out session",
    sessionsNote: "Each session is predicted by a model fitted on the other two.",
    session: "Session",
    statTitle: "What the test says",
    stats: {
      p: "Permutation p-value",
      pNote: "{permutations} permutations of the unweighted session mean, not of the pooled {pooled}.",
      mean: "Unweighted session mean",
      meanNote: "Null mean {nullMean}. No significant advantage over chance.",
      logLoss: "Log loss",
      logLossNote: "Uniform guessing would give {uniform}. The model's confidence is worse than no model.",
    },
    matrixTitle: "Confusion matrix, primary model",
    matrixNote: "Counts over {total} trials, {perWord} per word. A decoder that worked would concentrate counts on the diagonal.",
    trueLabel: "True word",
    predicted: "Predicted word",
    tableTitle: "The same values as a table",
    columns: ["Analysis", "Trials", "Balanced accuracy", "Macro-F1"],
  },
  es: {
    label: "Medido · EEG público · un participante",
    title: "Exactitud equilibrada por análisis",
    note: "Sesiones reservadas, cuatro clases. Solo el modelo EEG de habla interna se contrastó con el azar; las diferencias entre filas no se contrastaron y no deben leerse como una clasificación.",
    analysis: {
      innerEeg: "Habla interna · EEG",
      majority: "Baseline de clase mayoritaria",
      innerEog: "Habla interna · solo EOG",
      innerEmg: "Habla interna · solo EMG",
      cueEeg: "Habla interna · EEG durante la pista visual",
      pronouncedEeg: "Habla pronunciada · EEG",
      visualizedEeg: "Condición visualizada · EEG",
    },
    primaryTag: "Principal",
    trials: "ensayos",
    chance: "Azar 25 %",
    axis: "Exactitud equilibrada, escala de 0 % a 40 %",
    sessionsTitle: "Modelo principal por sesión reservada",
    sessionsNote: "Cada sesión se predice con un modelo ajustado con las otras dos.",
    session: "Sesión",
    statTitle: "Qué dice el contraste",
    stats: {
      p: "Valor p por permutación",
      pNote: "{permutations} permutaciones de la media no ponderada de las sesiones, no del {pooled} agrupado.",
      mean: "Media no ponderada de sesiones",
      meanNote: "Media nula {nullMean}. Sin ventaja significativa sobre el azar.",
      logLoss: "Pérdida logarítmica",
      logLossNote: "Una predicción uniforme daría {uniform}. La confianza del modelo es peor que no tener modelo.",
    },
    matrixTitle: "Matriz de confusión, modelo principal",
    matrixNote: "Recuentos sobre {total} ensayos, {perWord} por palabra. Un decodificador que funcionase concentraría los recuentos en la diagonal.",
    trueLabel: "Palabra real",
    predicted: "Palabra predicha",
    tableTitle: "Los mismos valores en una tabla",
    columns: ["Análisis", "Ensayos", "Exactitud equilibrada", "Macro-F1"],
  },
};
