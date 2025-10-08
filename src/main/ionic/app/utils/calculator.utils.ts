import {
  AbstractControl,
  ValidationErrors,
  ValidatorFn
} from "@angular/forms";
import {
  ActivityLevel,
  Goal,
  Sex
} from "../components/fitness-calculator/fitness-calculator.enums";

export function inchesSupValidator(sup: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (control == null) {
      return null;
    }
    const inches = control.value;
    const max = inches < sup;
    return max ? null : { sup: { sup: sup, actual: inches } };
  }
}

export function integerValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (control == null) {
      return null;
    }
    const integer = control.value == Math.floor(control.value);
    return integer ? null : { integer: true };
  }
}

export function positiveValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (control == null) {
      return null;
    }
    return control.value > 0 ? null : { positive: true };
  }
}

export const activityLevelMultipliers: { [key in ActivityLevel]: number } = {
  [ActivityLevel.Sedentary]: 1.2,
  [ActivityLevel.LightlyActive]: 1.375,
  [ActivityLevel.ModeratelyActive]: 1.55,
  [ActivityLevel.VeryActive]: 1.725,
  [ActivityLevel.ExtraActive]: 1.9
};

export const bmrOffset: { [key in Sex]: number } = {
  [Sex.Male]: 5,
  [Sex.Female]: -161,
};

export const goalModifiers: { [key in Goal]: number } = {
  [Goal.LoseWeight]: -500,
  [Goal.MaintainWeight]: 0,
  [Goal.GainWeight]: 500
};

export function calculateBMI(weightKg: number, heightCm: number): number {
  const heightInMeters = heightCm / 100;
  const bmi = weightKg / (heightInMeters * heightInMeters);
  return bmi;
}

export function calculateIdealWeight(sex: Sex, heightCm: number): number {
  const inchesOver5Feet = heightCm / 2.54 - 60;
  let idealWeight = 0;
  if (sex === Sex.Male) {
    idealWeight = 56.2 + 1.41 * inchesOver5Feet;
  } else {
    idealWeight = 53.1 + 1.36 * inchesOver5Feet;
  }
  return idealWeight;
}

export function calculateMaleBodyFatPercentage(heightCm: number, neckCm: number, waistCm: number) {
    const logArgument = waistCm - neckCm;
    return logArgument > 0 ? 495 / (1.0324 - 0.19077 * Math.log10(logArgument) + 0.15456 * Math.log10(heightCm)) - 450 : null;
}

export function calculateFemaleBodyFatPercentage(heightCm: number, neckCm: number, waistCm: number, hipCm: number) {
  const logArgument = waistCm + hipCm - neckCm;
  return logArgument > 0 ? 495 / (1.29579 - 0.35004 * Math.log10(logArgument) + 0.22100 * Math.log10(heightCm)) - 450 : null;
}

export function calculateBodyFatPercentage(sex: Sex, heightCm: number, neckCm: number, waistCm: number, hipCm: number | null): number | null {
  if (heightCm <= 0) return null;
  let bodyFatPercentage: number | null = null;
  if (sex === Sex.Male) {
    bodyFatPercentage = calculateMaleBodyFatPercentage(heightCm, neckCm, waistCm);
  } else {
    if (!hipCm) return null;
    bodyFatPercentage = calculateFemaleBodyFatPercentage(heightCm, neckCm, waistCm, hipCm)
  }
  if (bodyFatPercentage !== null && (bodyFatPercentage < 0 || bodyFatPercentage > 100)) {
    return null;
  }
  return bodyFatPercentage;
}

export function calculateAdjustedBodyWeight(actualWeight: number, idealWeight: number): number {
  return idealWeight + 0.4 * (actualWeight - idealWeight);
}
