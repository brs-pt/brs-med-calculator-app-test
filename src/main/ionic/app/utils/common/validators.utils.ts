import {
  AbstractControl,
  ValidationErrors,
  ValidatorFn
} from "@angular/forms";

export function inchesSupValidator(sup: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (control == null) {
      return null;
    }
    const inches = control.value;
    const max = inches < sup;
    return max ? null : { sup: { sup: sup, actual: inches } };
  }
}

export function integerValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (control == null) {
      return null;
    }
    const integer = control.value == Math.floor(control.value);
    return integer ? null : { integer: true };
  }
}

export function positiveValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (control == null) {
      return null;
    }
    return control.value > 0 ? null : { positive: true };
  }
}