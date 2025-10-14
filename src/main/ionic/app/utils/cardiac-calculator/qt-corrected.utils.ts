export function getRrInterval(heartRate: number): number {
  return 60 / heartRate;
}

export function qtcBazzetFormula(qtInterval: number, rrInterval: number): number {
  return qtInterval / Math.sqrt(rrInterval);
}

export function qtcFridericiaFormula(qtInterval: number, rrInterval: number): number {
  return qtInterval / Math.cbrt(rrInterval);
}

export function qtcHodgesFormula(qtInterval: number, heartRate: number): number {
  return qtInterval + 1.75 * (heartRate - 60);
}

export function qtcFraminghamFormula(qtInterval: number, rrInterval: number): number {
  return qtInterval + 154 * (1 - rrInterval);
}