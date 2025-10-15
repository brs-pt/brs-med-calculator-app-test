import {
  CONCENTRATION_MASS_UNITS,
  CONCENTRATION_VOLUME_UNITS,
  DOSAGE_NUMERATOR_UNITS,
  WEIGHT_UNITS,
} from '../../utils/dosage-calculator/dosage-calculator.data';
import { UnitType } from './dosage-calculator.enums';

export function getConcentrationInMgPerMl(
  concentration: number,
  concentrationNumeratorUnit: keyof typeof CONCENTRATION_MASS_UNITS,
  concentrationDenominatorUnit: keyof typeof CONCENTRATION_VOLUME_UNITS
): number {
  const concentrationNumeratorInfo = CONCENTRATION_MASS_UNITS[concentrationNumeratorUnit];
  const concentrationDenominatorInfo = CONCENTRATION_VOLUME_UNITS[concentrationDenominatorUnit];
  const concentrationInMgPerMl = (concentration * concentrationNumeratorInfo.factor) / concentrationDenominatorInfo.factor;
  return concentrationInMgPerMl;
}

export function calculateDoses(
  weight: number,
  weightUnit: keyof typeof WEIGHT_UNITS,
  dosage: number,
  dosageNumeratorUnit: keyof typeof DOSAGE_NUMERATOR_UNITS,
  dosageDenominatorUnit: keyof typeof WEIGHT_UNITS,
  concentration: number,
  concentrationNumeratorUnit: keyof typeof CONCENTRATION_MASS_UNITS,
  concentrationDenominatorUnit: keyof typeof CONCENTRATION_VOLUME_UNITS
) {
  const weightInKg = weight * WEIGHT_UNITS[weightUnit].factor;
  const numeratorUnitInfo = DOSAGE_NUMERATOR_UNITS[dosageNumeratorUnit];
  const dosageDenominatorInKg = WEIGHT_UNITS[dosageDenominatorUnit].factor;
  const dosageInBaseUnitPerKg = (dosage * numeratorUnitInfo.factor) / dosageDenominatorInKg;
  const totalDoseInBaseUnit = weightInKg * dosageInBaseUnitPerKg;
  const concentrationInMgPerMl = getConcentrationInMgPerMl(concentration, concentrationNumeratorUnit, concentrationDenominatorUnit);

  const calculatedDoses: { [unit: string]: number | null } = {};

  if (numeratorUnitInfo.type === UnitType.Mass) {
    // Dosage is Mass/Weight, calculate total mass and optionally volume
    for (const unitKey in DOSAGE_NUMERATOR_UNITS) {
      const unitInfo = DOSAGE_NUMERATOR_UNITS[unitKey];
      if (unitInfo.type === UnitType.Mass) {
        calculatedDoses[unitKey] = totalDoseInBaseUnit / unitInfo.factor;
      }
    }
    if (concentrationInMgPerMl) {
      calculatedDoses['mL'] = totalDoseInBaseUnit / concentrationInMgPerMl;
    }
  } else if (numeratorUnitInfo.type === UnitType.Volume) {
    // Dosage is Volume/Weight, calculate total volume and optionally mass
    for (const unitKey in DOSAGE_NUMERATOR_UNITS) {
      const unitInfo = DOSAGE_NUMERATOR_UNITS[unitKey];
      if (unitInfo.type === UnitType.Volume) {
        calculatedDoses[unitKey] = totalDoseInBaseUnit / unitInfo.factor;
      }
    }
    if (concentrationInMgPerMl) {
      const totalMassInMg = totalDoseInBaseUnit * concentrationInMgPerMl;
      for (const unitKey in CONCENTRATION_MASS_UNITS) {
        const unitInfo = CONCENTRATION_MASS_UNITS[unitKey];
        calculatedDoses[unitKey] = totalMassInMg / unitInfo.factor;
      }
    }
  }
  return calculatedDoses;
}