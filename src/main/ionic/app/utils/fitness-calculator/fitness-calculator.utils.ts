import {
  activityLevelMultipliers,
  bmrOffset,
  goalModifiers
} from '../../utils/fitness-calculator/fitness-calculator.data';
import {
  ActivityLevel,
  Goal,
  Sex
} from "./fitness-calculator.enums";

const MACROS_RATIO = {
  [Goal.LoseWeight]: {
    proteinRatio: 0.4,
    carbRatio: 0.4,
    fatRatio: 0.2,
  },
    [Goal.MaintainWeight]: {
    proteinRatio: 0.3,
    carbRatio: 0.4,
    fatRatio: 0.3,
  },
  [Goal.GainWeight]: {
    proteinRatio: 0.35,
    carbRatio: 0.45,
    fatRatio: 0.2,
  },
}

const SATURATED_FAT_MAX_RATIO = 0.1

const CALORIES_PER_GRAM = {
  protein: 4,
  carb: 4,
  fat: 9,
}

export function calculateBMI(weightKg: number, heightCm: number): number {
  const heightInMeters = heightCm / 100;
  const bmi = weightKg / (heightInMeters * heightInMeters);
  return bmi;
}

export function calculateBMR(weightKg: number, heightCm: number, age: number, sex: Sex): number {
  return 10 * weightKg + 6.25 * heightCm - 5 * age + bmrOffset[sex as Sex];
}

export function calculateTargetCalories(bmr: number, activityLevel: ActivityLevel, goal: Goal): number {
  return bmr * activityLevelMultipliers[activityLevel as ActivityLevel] + goalModifiers[goal]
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

export function calculateMaleBodyFatPercentage(heightCm: number, neckCm: number, waistCm: number): number {
  return 495 / (1.0324 - 0.19077 * Math.log10(waistCm - neckCm) + 0.15456 * Math.log10(heightCm)) - 450;
}

export function calculateFemaleBodyFatPercentage(heightCm: number, neckCm: number, waistCm: number, hipCm: number): number {
  return 495 / (1.29579 - 0.35004 * Math.log10(waistCm + hipCm - neckCm) + 0.22100 * Math.log10(heightCm)) - 450;
}

export function calculateAdjustedBodyWeight(actualWeight: number, idealWeight: number): number {
  return idealWeight + 0.4 * (actualWeight - idealWeight);
}

export function calculateDuBoisBSA(weightKg: number, heightCm: number) {
  return 0.007184 * Math.pow(weightKg, 0.425) * Math.pow(heightCm, 0.725);
}

export function calculateMostellerBSA(weightKg: number, heightCm: number) {
  return 0.016667 * Math.pow(weightKg, 0.5) * Math.pow(heightCm, 0.5);
}

export function calculateHaycockBSA(weightKg: number, heightCm: number) {
  return 0.024265 * Math.pow(weightKg, 0.5378) * Math.pow(heightCm, 0.3964);
}

export function calculateGehanGeorge(weightKg: number, heightCm: number) {
  return 0.0235 * Math.pow(weightKg, 0.51456) * Math.pow(heightCm, 0.42246);
}

export function calculateBoydBSA(weightKg: number, heightCm: number) {
  return 0.03330 * Math.pow(weightKg, (0.6157 - 0.0188 * Math.log10(weightKg))) * Math.pow(heightCm, 0.3);
}

export function calculateFujimotoBSA(weightKg: number, heightCm: number) {
  return 0.008883 * Math.pow(weightKg, 0.444) * Math.pow(heightCm, 0.663);
}

export function calculateTakahiraBSA(weightKg: number, heightCm: number) {
  return 0.007241 * Math.pow(weightKg, 0.425) * Math.pow(heightCm, 0.725);
}

export function calculateSchlichBSA(weightKg: number, heightCm: number, sex: Sex) {
  switch (sex) {
    case Sex.Male:
      return 0.000579479 * Math.pow(weightKg, 0.38) * Math.pow(heightCm, 1.24);
    case Sex.Female:
      return 0.000975482 * Math.pow(weightKg, 0.46) * Math.pow(heightCm, 1.08);
  }
}

export function calculateMacros(calories: number, goal: Goal): {
  proteinGrams: number,
  carbGrams: number,
  fatGrams: number,
  saturatedFatGrams: number,
  unsaturatedFatGrams: number,
} {
  const proteinGrams = (calories * MACROS_RATIO[goal].proteinRatio) / CALORIES_PER_GRAM.protein;
  const carbGrams = (calories * MACROS_RATIO[goal].carbRatio) / CALORIES_PER_GRAM.carb;
  const fatGrams = (calories * MACROS_RATIO[goal].fatRatio) / CALORIES_PER_GRAM.fat;
  const saturatedFatGrams = (calories * SATURATED_FAT_MAX_RATIO) / CALORIES_PER_GRAM.fat;
  const unsaturatedFatGrams = Math.max(0, fatGrams - saturatedFatGrams);
  return {
    proteinGrams,
    carbGrams,
    fatGrams,
    saturatedFatGrams,
    unsaturatedFatGrams
  }
}