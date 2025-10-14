const MILLISECONDS_PER_DAY = 86400000;
const FORTY_WEEKS = 280;
const TWO_WEEKS = 14;
const DAYS_PER_WEEK = 7;

function calculatePregnancyDates(baseDateString: string, initialGestationalDays: number) {
  const baseDate = new Date(baseDateString);
  const dueDate = new Date(baseDate);
  dueDate.setDate(dueDate.getDate() + FORTY_WEEKS - initialGestationalDays);
  const daysSinceRefDate = Math.floor((new Date().getTime() - baseDate.getTime()) / MILLISECONDS_PER_DAY);
  const currentGestationalDays = initialGestationalDays + daysSinceRefDate;
  // Revisar condiciones adecuadas.
  if (currentGestationalDays >= 0) {
    return {
      estimatedDueDate: dueDate,
      gestationalAgeWeeks: Math.floor(currentGestationalDays / DAYS_PER_WEEK),
      gestationalAgeDays: currentGestationalDays % DAYS_PER_WEEK,
    }
  } else {
    return {
      estimatedDueDate: null,
      gestationalAgeWeeks: null,
      gestationalAgeDays: null,
    }
  }
}

export function calculatePregnancyDatesLMP(lmpDate: string) {
  return calculatePregnancyDates(lmpDate, 0);
}

export function calculatePregnancyDatesConception(conceptionDate: string) {
  return calculatePregnancyDates(conceptionDate, TWO_WEEKS);
}

export function calculatePregnancyDatesUltrasound(ultrasoundDate: string, gestationalAgeWeeks: number, gestationalAgeDays: number) {
  return calculatePregnancyDates(ultrasoundDate, (gestationalAgeWeeks * DAYS_PER_WEEK) + gestationalAgeDays);
}

export function calculatePregnancyDatesIVF(ivfTransferDate: string, embryoAgeDays: number) {
  return calculatePregnancyDates(ivfTransferDate, embryoAgeDays + TWO_WEEKS);
}