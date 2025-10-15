interface PointMarker {
  max: number,
  value: number
}

type PointsTable = [...PointMarker[]]

interface PointsTablesBySex {
  age: PointsTable,
  hdl: PointsTable,
  totalCholesterol: PointsTable,
  treatedSbp: PointsTable,
  untreatedSbp: PointsTable,
  risk: PointsTable,
}

const AGE_POINTS_FOR_FEMALES: PointsTable = [
  { max: 35, value: 0 },
  { max: 40, value: 2 },
  { max: 45, value: 4 },
  { max: 50, value: 5 },
  { max: 55, value: 7 },
  { max: 60, value: 8 },
  { max: 65, value: 9 },
  { max: 70, value: 10 },
  { max: 75, value: 11 },
  { max: Infinity, value: 12 },
]

const HDL_POINTS_FOR_FEMALES: PointsTable = [
  { max: 35, value: 2 },
  { max: 45, value: 1 },
  { max: 50, value: 0 },
  { max: 60, value: -1 },
  { max: Infinity, value: -2 },
]

const TOTAL_CHOLESTEROL_POINTS_FOR_FEMALES: PointsTable = [
  { max: 160, value: 0 },
  { max: 200, value: 1 },
  { max: 240, value: 3 },
  { max: 280, value: 4 },
  { max: Infinity, value: 5 },
]

const TREATED_SBP_POINTS_FOR_FEMALES: PointsTable = [
  { max: 120, value: -1 },
  { max: 130, value: 2 },
  { max: 140, value: 3 },
  { max: 150, value: 5 },
  { max: 160, value: 6 },
  { max: Infinity, value: 7 },
]

const UNTREATED_SBP_POINTS_FOR_FEMALES: PointsTable = [
  { max: 120, value: -3 },
  { max: 130, value: 0 },
  { max: 140, value: 1 },
  { max: 150, value: 2 },
  { max: 160, value: 4 },
  { max: Infinity, value: 5 },
]

const RISK_FOR_FEMALES: PointsTable = [
  { max: -1, value: 1 },
  { max: 0, value: 1 },
  { max: 1, value: 1.2 },
  { max: 2, value: 1.5 },
  { max: 3, value: 1.7 },
  { max: 4, value: 2 },
  { max: 5, value: 2.4 },
  { max: 6, value: 2.8 },
  { max: 7, value: 3.3 },
  { max: 8, value: 3.9 },
  { max: 9, value: 4.5 },
  { max: 10, value: 5.3 },
  { max: 11, value: 6.3 },
  { max: 12, value: 7.3 },
  { max: 13, value: 8.6 },
  { max: 14, value: 10 },
  { max: 15, value: 11.7 },
  { max: 16, value: 13.7 },
  { max: 17, value: 15.9 },
  { max: 18, value: 18.5 },
  { max: 19, value: 21.5 },
  { max: 20, value: 24.8 },
  { max: 21, value: 28.5 },
  { max: Infinity, value: 30 },
]

const AGE_POINTS_FOR_MALES: PointsTable = [
  { max: 35, value: 0 },
  { max: 40, value: 2 },
  { max: 45, value: 5 },
  { max: 50, value: 6 },
  { max: 55, value: 8 },
  { max: 60, value: 10 },
  { max: 65, value: 11 },
  { max: 70, value: 12 },
  { max: 75, value: 14 },
  { max: Infinity, value: 15 },
]

const HDL_POINTS_FOR_MALES: PointsTable = [
  { max: 35, value: 2 },
  { max: 45, value: 1 },
  { max: 50, value: 0 },
  { max: 60, value: -1 },
  { max: Infinity, value: -2 },
]

const TOTAL_CHOLESTEROL_POINTS_FOR_MALES: PointsTable = [
  { max: 160, value: 0 },
  { max: 200, value: 1 },
  { max: 240, value: 2 },
  { max: 280, value: 3 },
  { max: Infinity, value: 4 },
]

const TREATED_SBP_POINTS_FOR_MALES: PointsTable = [
  { max: 120, value: 0 },
  { max: 130, value: 2 },
  { max: 140, value: 3 },
  { max: 160, value: 4 },
  { max: Infinity, value: 5 },
]

const UNTREATED_SBP_POINTS_FOR_MALES: PointsTable = [
  { max: 120, value: -2 },
  { max: 130, value: 0 },
  { max: 140, value: 1 },
  { max: 160, value: 2 },
  { max: Infinity, value: 3 },
]

const RISK_FOR_MALES: PointsTable = [
  { max: -2, value: 1 },
  { max: -1, value: 1.1 },
  { max: 0, value: 1.4 },
  { max: 1, value: 1.6 },
  { max: 2, value: 1.9 },
  { max: 3, value: 2.3 },
  { max: 4, value: 2.8 },
  { max: 5, value: 3.3 },
  { max: 6, value: 3.9 },
  { max: 7, value: 4.7 },
  { max: 8, value: 5.6 },
  { max: 9, value: 6.7 },
  { max: 10, value: 7.9 },
  { max: 11, value: 9.4 },
  { max: 12, value: 11.2 },
  { max: 13, value: 13.2 },
  { max: 14, value: 15.6 },
  { max: 15, value: 18.4 },
  { max: 16, value: 21.6 },
  { max: 17, value: 25.3 },
  { max: 18, value: 29.4 },
  { max: Infinity, value: 30 },
]

const POINT_TABLES = {
  Female: {
    age: AGE_POINTS_FOR_FEMALES,
    hdl: HDL_POINTS_FOR_FEMALES,
    totalCholesterol: TOTAL_CHOLESTEROL_POINTS_FOR_FEMALES,
    treatedSbp: TREATED_SBP_POINTS_FOR_FEMALES,
    untreatedSbp: UNTREATED_SBP_POINTS_FOR_FEMALES,
    risk: RISK_FOR_FEMALES,
  },
  Male: {
    age: AGE_POINTS_FOR_MALES,
    hdl: HDL_POINTS_FOR_MALES,
    totalCholesterol: TOTAL_CHOLESTEROL_POINTS_FOR_MALES,
    treatedSbp: TREATED_SBP_POINTS_FOR_MALES,
    untreatedSbp: UNTREATED_SBP_POINTS_FOR_MALES,
    risk: RISK_FOR_MALES,
  },
};

const HEART_AGE_FOR_FEMALES: { [key: number]: string } = {
  1: '31',
  2: '34',
  3: '36',
  4: '39',
  5: '42',
  6: '45',
  7: '48',
  8: '51',
  9: '55',
  10: '59',
  11: '64',
  12: '68',
  13: '73',
  14: '79',
};

const HEART_AGE_FOR_MALES: { [key: number]: string } = {
  0: '30',
  1: '32',
  2: '34',
  3: '36',
  4: '38',
  5: '40',
  6: '42',
  7: '45',
  8: '48',
  9: '51',
  10: '54',
  11: '57',
  12: '60',
  13: '64',
  14: '68',
  15: '72',
  16: '76',
};

function getSmokingPoints(sex: 'Male' | 'Female', isSmoker: boolean) {
  return isSmoker ? (sex === 'Male' ? 4 : 3) : 0
}

function getDiabeticPoints(sex: 'Male' | 'Female', isDiabetic: boolean) {
  return isDiabetic ? (sex === 'Male' ? 3 : 4) : 0
}

export function calculateHeartAge(points: number, sex: 'Male' | 'Female'): string | null {
  if (sex === 'Female') {
    if (points < 1) return '< 30';
    if (points >= 15) return '> 80';
    return HEART_AGE_FOR_FEMALES[points];
  } else { // Male
    if (points < 0) return '< 30';
    if (points >= 17) return '> 80';
    return HEART_AGE_FOR_MALES[points];
  }
}

function findValueInTable(value: number, table: PointsTable) {
  return table.find(e => value < e.max)!.value;
}

export function calculateFraminghamPoints(age: number, sex: 'Male' | 'Female', hdl: number, totalCholesterol: number, sbp: number, isTreated: boolean, isSmoker: boolean, isDiabetic: boolean): number {
  const table: PointsTablesBySex = POINT_TABLES[sex];
  let totalPoints = 0;
  totalPoints += findValueInTable(age, table.age)!;
  totalPoints += findValueInTable(hdl, table.hdl)!;
  totalPoints += findValueInTable(totalCholesterol, table.totalCholesterol)!;
  totalPoints += findValueInTable(sbp, isTreated ? table.treatedSbp : table.untreatedSbp)!;
  totalPoints += getSmokingPoints(sex, isSmoker);
  totalPoints += getDiabeticPoints(sex, isDiabetic);

  return totalPoints;
}

export function calculateFraminghamRiskFromPoints(points: number, sex: 'Male' | 'Female'): string {
  if (sex === 'Male') {
    if (points <= -3) {
      return "< 1";
    } else if (points >= 18) {
      return "> 30";
    }
  } else {
    if (points <= -2) {
      return "< 1";
    } else if (points >= 21) {
      return "> 30";
    }
  }

  return findValueInTable(points, POINT_TABLES[sex].risk).toString();
}