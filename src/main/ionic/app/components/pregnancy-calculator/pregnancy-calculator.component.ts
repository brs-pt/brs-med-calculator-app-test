import { CommonModule } from '@angular/common';
import {
  Component,
  OnInit
} from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import {
  IonBackButton,
  IonButtons,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonCol,
  IonContent,
  IonDatetime,
  IonGrid,
  IonHeader,
  IonItem,
  IonLabel,
  IonList,
  IonNote,
  IonRow,
  IonSelect,
  IonSelectOption,
  IonTitle,
  IonToolbar
} from '@ionic/angular/standalone';
import { getFormValues, hasNullValues } from '../../utils/common/form-values.utils';
import { integerValidator } from '../../utils/common/validators.utils';
import { CalculationMethod } from '../../utils/pregnancy-calculator/pregnancy-calculator.enums';
import {
  calculatePregnancyDatesConception,
  calculatePregnancyDatesIVF,
  calculatePregnancyDatesLMP,
  calculatePregnancyDatesUltrasound,
} from '../../utils/pregnancy-calculator/pregnancy-calculator.utils';
import { FormFieldComponent } from '../form-field/form-field.component';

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
    IonDatetime,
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
    this.pregnancyForm.valueChanges.subscribe(() => this.calculatePregnancyDates());
    this.methodControl.valueChanges.subscribe(() => this._clearFormValues());
    this.calculatePregnancyDates();
  }

  get methodControl() { return this.pregnancyForm.get('method') as FormControl; }
  get lmpDateControl() { return this.pregnancyForm.get('lmpDate') as FormControl; }
  get conceptionDateControl() { return this.pregnancyForm.get('conceptionDate') as FormControl; }
  get ultrasoundDateControl() { return this.pregnancyForm.get('ultrasoundDate') as FormControl; }
  get gestationalAgeWeeksControl() { return this.pregnancyForm.get('gestationalAgeWeeks') as FormControl; }
  get gestationalAgeDaysControl() { return this.pregnancyForm.get('gestationalAgeDays') as FormControl; }
  get ivfTransferDateControl() { return this.pregnancyForm.get('ivfTransferDate') as FormControl; }
  get embryoAgeDaysControl() { return this.pregnancyForm.get('embryoAgeDays') as FormControl; }

  calculatePregnancyDates() {
    this._clearPregnancyDates()
    const formValues = getFormValues(this.pregnancyForm);

    switch (formValues['method'] as CalculationMethod) {
      case CalculationMethod.Conception:
        this._calculatePregnancyDatesConception(formValues);
        break;
      case CalculationMethod.IVF:
        this._calculatePregnancyDatesIVF(formValues);
        break;
      case CalculationMethod.LMP:
        this._calculatePregnancyDatesLMP(formValues);
        break;
      case CalculationMethod.Ultrasound:
        this._calculatePregnancyDatesUltrasound(formValues);
        break;
    }
  }

  private _clearFormValues(): void {
    this.pregnancyForm.reset({
      method: this.methodControl.value
    });
  }

  private _setPregnancyDates({ estimatedDueDate, gestationalAgeWeeks, gestationalAgeDays }: any) {
    this.estimatedDueDate = estimatedDueDate;
    this.gestationalAgeWeeks = gestationalAgeWeeks;
    this.gestationalAgeDays = gestationalAgeDays;
  }

  private _clearPregnancyDates() {
    this._setPregnancyDates({ estimatedDueDate: null, gestationalAgeWeeks: null, gestationalAgeDays: null });
  }

  private _calculatePregnancyDatesConception({ conceptionDate }: any) {
    if (conceptionDate === null) {
      this._clearPregnancyDates()
    } else {
      this._setPregnancyDates(calculatePregnancyDatesConception(conceptionDate));
    }
  }

  private _calculatePregnancyDatesIVF({ ivfTransferDate, embryoAgeDays }: any) {
    if (hasNullValues(ivfTransferDate, embryoAgeDays)) {
      this._clearPregnancyDates()
    } else {
      this._setPregnancyDates(calculatePregnancyDatesIVF(ivfTransferDate, embryoAgeDays));
    }
  }

  private _calculatePregnancyDatesLMP({ lmpDate }: any) {
    if (lmpDate === null) {
      this._clearPregnancyDates()
    } else {
      this._setPregnancyDates(calculatePregnancyDatesLMP(lmpDate));
    }
  }

  private _calculatePregnancyDatesUltrasound({ ultrasoundDate, gestationalAgeWeeks, gestationalAgeDays }: any) {
    if (hasNullValues(ultrasoundDate, gestationalAgeWeeks, gestationalAgeDays)) {
      this._clearPregnancyDates()
    } else {
      this._setPregnancyDates(calculatePregnancyDatesUltrasound(ultrasoundDate, gestationalAgeWeeks, gestationalAgeDays));
    }
  }
}

