import { LeadSign } from "./cardiac-calculator.enums";

export function calculateCardiacAxis(leadI: LeadSign, leadAVF: LeadSign): string {
  console.log(leadI, leadAVF);
  switch (leadI) {
    case (LeadSign.Positive):
      switch (leadAVF) {
        case (LeadSign.Positive):
          return 'Normal Axis (0° to +90°)';
        case (LeadSign.Negative):
          return 'Left Axis Deviation (-1° to -90°)';
      }
    case (LeadSign.Negative):
      switch (leadAVF) {
        case (LeadSign.Positive):
          return 'Right Axis Deviation (+91° to +180°)';
        case (LeadSign.Negative):
          return 'Extreme Axis Deviation (-91° to -180°)';
      }
  }
}