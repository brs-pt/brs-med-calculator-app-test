// Sources:
// https://www.ahajournals.org/doi/10.1161/01.cir.0000437741.48606.98
// https://www.nhlbi.nih.gov/sites/default/files/media/docs/risk-assessment.pdf

interface AscvdCoefficients {
  lnAge: number;
  lnAge_lnAge: number;
  lnTotalChol: number;
  lnAge_lnTotalChol: number;
  lnHdl: number;
  lnAge_lnHdl: number;
  lnSbp_treated: number;
  lnAge_lnSbp_treated: number;
  lnSbp_untreated: number;
  lnAge_lnSbp_untreated: number;
  smoker: number;
  lnAge_smoker: number;
  diabetes: number;
  mean: number;
  s10: number;
}

const coefficients: { [key: string]: { [key: string]: AscvdCoefficients } } = {
  Male: {
    'White/Other': {
      lnAge: 12.344,
      lnAge_lnAge: 0,
      lnTotalChol: 11.853,
      lnAge_lnTotalChol: -2.664,
      lnHdl: -7.99,
      lnAge_lnHdl: 1.769,
      lnSbp_treated: 1.797,
      lnAge_lnSbp_treated: 0,
      lnSbp_untreated: 1.764,
      lnAge_lnSbp_untreated: 0,
      smoker: 7.837,
      lnAge_smoker: -1.795,
      diabetes: 0.658,
      mean: 61.18,
      s10: 0.9144,
    },
    'African American': {
      lnAge: 2.469,
      lnAge_lnAge: 0,
      lnTotalChol: 0.302,
      lnAge_lnTotalChol: 0,
      lnHdl: -0.307,
      lnAge_lnHdl: 0,
      lnSbp_treated: 1.916,
      lnAge_lnSbp_treated: 0,
      lnSbp_untreated: 1.809,
      lnAge_lnSbp_untreated: 0,
      smoker: 0.549,
      lnAge_smoker: 0,
      diabetes: 0.645,
      mean: 19.54,
      s10: 0.8954,
    },
  },
  Female: {
    'White/Other': {
      lnAge: -29.799,
      lnAge_lnAge: 4.884,
      lnTotalChol: 13.54,
      lnAge_lnTotalChol: -3.114,
      lnHdl: -13.578,
      lnAge_lnHdl: 3.149,
      lnSbp_treated: 2.019,
      lnAge_lnSbp_treated: 0,
      lnSbp_untreated: 1.957,
      lnAge_lnSbp_untreated: 0,
      smoker: 7.574,
      lnAge_smoker: -1.665,
      diabetes: 0.661,
      mean: -29.18,
      s10: 0.9665,
    },
    'African American': {
      lnAge: 17.114,
      lnAge_lnAge: 0,
      lnTotalChol: 0.94,
      lnAge_lnTotalChol: 0,
      lnHdl: -18.92,
      lnAge_lnHdl: 4.475,
      lnSbp_treated: 29.291,
      lnAge_lnSbp_treated: -6.432,
      lnSbp_untreated: 27.82,
      lnAge_lnSbp_untreated: -6.087,
      smoker: 0.691,
      lnAge_smoker: 0,
      diabetes: 0.874,
      mean: 86.61,
      s10: 0.9533,
    },
  },
};

export function calculateAscvdRisk(
  age: number,
  sex: string,
  race: string,
  totalCholesterol: number,
  hdlCholesterol: number,
  systolicBP: number,
  onHypertensionTreatment: boolean,
  isSmoker: boolean,
  hasDiabetes: boolean
): number | null {
  if (!age || !sex || !race || !totalCholesterol || !hdlCholesterol || !systolicBP) {
    return null;
  }

  const lnAge = Math.log(age);
  const lnTotalChol = Math.log(totalCholesterol);
  const lnHdl = Math.log(hdlCholesterol);
  const lnSbp = Math.log(systolicBP);
  const smokerTerm = isSmoker ? 1 : 0;
  const diabetesTerm = hasDiabetes ? 1 : 0;

  const coeffs = coefficients[sex]?.[race];

  if (!coeffs) {
    return null;
  }

  let individualSum = 0;
  individualSum += coeffs.lnAge * lnAge;
  individualSum += coeffs.lnAge_lnAge * lnAge * lnAge;
  individualSum += coeffs.lnTotalChol * lnTotalChol;
  individualSum += coeffs.lnAge_lnTotalChol * lnAge * lnTotalChol;
  individualSum += coeffs.lnHdl * lnHdl;
  individualSum += coeffs.lnAge_lnHdl * lnAge * lnHdl;
  individualSum += smokerTerm * coeffs.smoker;
  individualSum += smokerTerm * lnAge * coeffs.lnAge_smoker;
  individualSum += diabetesTerm * coeffs.diabetes;

  if (onHypertensionTreatment) {
    individualSum += coeffs.lnSbp_treated * lnSbp;
    individualSum += coeffs.lnAge_lnSbp_treated * lnAge * lnSbp;
  } else {
    individualSum += coeffs.lnSbp_untreated * lnSbp;
    individualSum += coeffs.lnAge_lnSbp_untreated * lnAge * lnSbp;
  }

  const risk = 1 - Math.pow(coeffs.s10, Math.exp(individualSum - coeffs.mean));
  return risk * 100;
}