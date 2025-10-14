
import { UnitType } from "./dosage-calculator.enums";
import { UnitDict } from "./dosage-calculator.models";

export const WEIGHT_UNITS: UnitDict = {
  kg: { factor: 1 },
  lb: { factor: 0.453592 },
};

export const DOSAGE_NUMERATOR_UNITS: UnitDict = {
  mg: { factor: 1, type: UnitType.Mass },
  mcg: { factor: 0.001, type: UnitType.Mass },
  g: { factor: 1000, type: UnitType.Mass },
  mL: { factor: 1, type: UnitType.Volume },
};

export const CONCENTRATION_MASS_UNITS: UnitDict = {
  mg: { factor: 1, type: UnitType.Mass },
  mcg: { factor: 0.001, type: UnitType.Mass },
  g: { factor: 1000, type: UnitType.Mass },
};

export const CONCENTRATION_VOLUME_UNITS: UnitDict = {
  mL: { factor: 1, type: UnitType.Volume },
  L: { factor: 1000, type: UnitType.Volume },
};
