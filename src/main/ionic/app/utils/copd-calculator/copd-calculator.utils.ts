export function calculateBMI(height: number, weight: number): number {
  const heightInMeters = height / 100;
  return weight / (heightInMeters * heightInMeters);
}

export function calculateBodeScore(fev1: number, walkDistance: number, mrcDyspnea: number, bmi: number) {

  let score = 0;

  // FEV1 points
  if (fev1 < 36) {
    score += 3;
  } else if (fev1 >= 36 && fev1 <= 49) {
    score += 2;
  } else if (fev1 >= 50 && fev1 <= 64) {
    score += 1;
  }

  // Walk distance points
  if (walkDistance < 150) {
    score += 3;
  } else if (walkDistance >= 150 && walkDistance <= 249) {
    score += 2;
  } else if (walkDistance >= 250 && walkDistance <= 349) {
    score += 1;
  }

  // mMRC points
  if (mrcDyspnea == 4) {
    score += 3;
  } else if (mrcDyspnea == 3) {
    score += 2;
  } else if (mrcDyspnea == 2) {
    score += 1;
  }

  // BMI points
  if (bmi <= 21) {
    score += 1;
  }

  return score;
}

export function calculateSurvivalRate(score: number): number | null {
    if (score >= 7) {
      return 18;
    } else if (score >= 5 && score <= 6) {
      return 57;
    } else if (score >= 3 && score <= 4) {
      return 67;
    } else if (score >= 0 && score <= 2) {
      return 80;
    }
    return null
}