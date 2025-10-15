import { UnitType } from "./dosage-calculator.enums";

export interface Unit {
  factor: number;
  type?: UnitType;
}

export type UnitDict = { [key: string]: Unit };