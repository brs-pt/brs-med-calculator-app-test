import {
  Component,
  OnInit
} from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButtons,
  IonBackButton,
  IonList,
  IonItem,
  IonLabel,
  IonSelect,
  IonSelectOption,
  IonNote,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonGrid,
  IonRow,
  IonCol
} from '@ionic/angular/standalone';
import { FormFieldComponent } from '../form-field/form-field.component';
import { integerValidator } from '../../utils/calculator.utils';

enum CalculationMethod {
  LMP = 'LMP',
  Conception = 'Conception',
  Ultrasound = 'Ultrasound',
  IVF = 'IVF'
}

@Component({
  selector: 'app-pregnancy-calculator',
  templateUrl: './pregnancy-calculator.component.html',
  styleUrls: ['./pregnancy-calculator.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormFieldComponent,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButtons,
    IonBackButton,
    IonList,
    IonItem,
    IonLabel,
    IonSelect,
    IonSelectOption,
    IonNote,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonGrid,
    IonRow,
    IonCol,
    ReactiveFormsModule,
  ]
})
export class PregnancyCalculatorComponent implements OnInit {
  public CalculationMethod = CalculationMethod;

  pregnancyForm: FormGroup = new FormGroup({
    method: new FormControl(CalculationMethod.LMP, [Validators.required]),
    lmpDate: new FormControl(null),
    conceptionDate: new FormControl(null),
    ultrasoundDate: new FormControl(null),
    gestationalAgeWeeks: new FormControl(null, [Validators.required, Validators.min(0), integerValidator()]),
    gestationalAgeDays: new FormControl(null, [Validators.required, Validators.min(0), Validators.max(6), integerValidator()]),
    ivfTransferDate: new FormControl(null),
    embryoAgeDays: new FormControl(null, [Validators.required, Validators.min(0), integerValidator()]),
  });

  public estimatedDueDate: Date | null = null;
  public gestationalAgeWeeks: number | null = null;
  public gestationalAgeDays: number | null = null;

  constructor() { }

  ngOnInit(): void {
    this.pregnancyForm.valueChanges.subscribe(() => this.calculate());
    this.calculate();
  }

  get methodControl() { return this.pregnancyForm.get('method') as FormControl; }
  get lmpDateControl() { return this.pregnancyForm.get('lmpDate') as FormControl; }
  get conceptionDateControl() { return this.pregnancyForm.get('conceptionDate') as FormControl; }
  get ultrasoundDateControl() { return this.pregnancyForm.get('ultrasoundDate') as FormControl; }
  get gestationalAgeWeeksControl() { return this.pregnancyForm.get('gestationalAgeWeeks') as FormControl; }
  get gestationalAgeDaysControl() { return this.pregnancyForm.get('gestationalAgeDays') as FormControl; }
  get ivfTransferDateControl() { return this.pregnancyForm.get('ivfTransferDate') as FormControl; }
  get embryoAgeDaysControl() { return this.pregnancyForm.get('embryoAgeDays') as FormControl; }

  calculate() {
    this.estimatedDueDate = null;
    this.gestationalAgeWeeks = null;
    this.gestationalAgeDays = null;

    const formValues: { [key: string]: any } = {};
    for (const key of Object.keys(this.pregnancyForm.controls)) {
      const control = this.pregnancyForm.get(key);
      formValues[key] = control?.valid ? control.value : null;
    }
    const formValue = formValues;

    switch (formValue['method']) {
      case CalculationMethod.LMP:
        if (formValue['lmpDate']) {
          const lmp = new Date(formValue['lmpDate']);
          this._calculatePregnancyDates(lmp, 280, lmp, 0);
        }
        break;
      case CalculationMethod.Conception:
        if (formValue['conceptionDate']) {
          const conception = new Date(formValue['conceptionDate']);
          this._calculatePregnancyDates(conception, 266, conception, 0);
        }
        break;
      case CalculationMethod.Ultrasound:
        if (formValue['ultrasoundDate'] && formValue['gestationalAgeWeeks'] !== null && formValue['gestationalAgeDays'] !== null) {
          const ultrasound = new Date(formValue['ultrasoundDate']);
          const gestationalDaysAtUltrasound = (formValue['gestationalAgeWeeks'] * 7) + formValue['gestationalAgeDays'];
          const daysToDueDate = (40 * 7) - gestationalDaysAtUltrasound;
          this._calculatePregnancyDates(ultrasound, daysToDueDate, ultrasound, gestationalDaysAtUltrasound);
        }
        break;
      case CalculationMethod.IVF:
        if (formValue['ivfTransferDate'] && formValue['embryoAgeDays'] !== null) {
          const ivfTransfer = new Date(formValue['ivfTransferDate']);
          const daysToDueDate = (266 - formValue['embryoAgeDays']);
          this._calculatePregnancyDates(ivfTransfer, daysToDueDate, ivfTransfer, formValue['embryoAgeDays']);
        }
        break;
    }
  }

  private _getDayDifference(date1: Date, date2: Date): number {
    const diffTime = Math.abs(date1.getTime() - date2.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }

  private _calculatePregnancyDates(baseDate: Date, daysToDueDate: number, gestationalAgeRefDate: Date, initialGestationalDays: number) {
    const dueDate = new Date(baseDate);
    dueDate.setDate(dueDate.getDate() + daysToDueDate);
    this.estimatedDueDate = dueDate;

    const daysSinceRefDate = this._getDayDifference(new Date(), gestationalAgeRefDate);
    const currentGestationalDays = initialGestationalDays + daysSinceRefDate;
    this.gestationalAgeWeeks = Math.floor(currentGestationalDays / 7);
    this.gestationalAgeDays = currentGestationalDays % 7;
  }
}
