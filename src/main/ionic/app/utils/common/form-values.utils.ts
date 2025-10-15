import { FormGroup } from "@angular/forms";

export function getFormValues(form: FormGroup) {
  const formValues: { [key: string]: any } = {};
  for (const key of Object.keys(form.controls)) {
    const control = form.get(key);
    formValues[key] = control?.valid ? control.value : null;
  }
  return formValues;
}

export function hasNullValues(...args: any[]) {
  return args.some((arg) => arg === null);
}