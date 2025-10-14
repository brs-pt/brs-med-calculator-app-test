export function calculateMAP(mapDiastolicBP: number, mapSystolicBP: number): number {
  return mapDiastolicBP + (mapSystolicBP - mapDiastolicBP) / 3;
}