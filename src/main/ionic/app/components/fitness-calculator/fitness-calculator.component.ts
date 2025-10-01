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
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonCol,
  IonContent,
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
  IonToolbar,
  IonButtons,
  IonBackButton
} from '@ionic/angular/standalone';
import {
  ActivityLevel,
  Goal,
  Sex
} from './fitness-calculator.enums';
import { FormFieldComponent } from '../form-field/form-field.component';
import {
  activityLevelMultipliers,
  bmrOffset,
  goalModifiers,
  inchesSupValidator,
  integerValidator,
  positiveValidator
} from '../../utils/calculator.utils';

@Component({
  selector: 'app-fitness-calculator',
  templateUrl: 'fitness-calculator.component.html',
  styleUrls: ['fitness-calculator.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormFieldComponent,
    IonCard,
    IonCardContent,
    IonCardHeader,
    IonCardTitle,
    IonCol,
    IonContent,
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
    IonToolbar,
    IonButtons,
    IonBackButton,
    ReactiveFormsModule,
  ]
})
export class FitnessCalculatorComponent implements OnInit {
  public Sex = Sex;
  public ActivityLevel = ActivityLevel;
  public Goal = Goal;

  fitnessForm: FormGroup = new FormGroup({
    units: new FormControl('Metric', [Validators.required]),
    weightKg: new FormControl(null, [Validators.min(0)]),
    weightLb: new FormControl(null, [Validators.min(0)]),
    heightCm: new FormControl(null, [Validators.required, positiveValidator()]),
    heightFt: new FormControl(null, [Validators.required, Validators.min(0), integerValidator()]),
    heightIn: new FormControl(null, [Validators.required, Validators.min(0), inchesSupValidator(12)]),
    age: new FormControl(null, [Validators.min(0)]),
    sex: new FormControl(null),
    activityLevel: new FormControl(null),
    goal: new FormControl(null),
    neckCm: new FormControl(null, [Validators.min(0)]),
    waistCm: new FormControl(null, [Validators.min(0)]),
    hipCm: new FormControl(null, [Validators.min(0)]),
    neckIn: new FormControl(null, [Validators.min(0)]),
    waistIn: new FormControl(null, [Validators.min(0)]),
    hipIn: new FormControl(null, [Validators.min(0)]),
  });

  get weightKgControl() { return this.fitnessForm.get('weightKg') as FormControl; }
  get weightLbControl() { return this.fitnessForm.get('weightLb') as FormControl; }
  get heightCmControl() { return this.fitnessForm.get('heightCm') as FormControl; }
  get heightFtControl() { return this.fitnessForm.get('heightFt') as FormControl; }
  get heightInControl() { return this.fitnessForm.get('heightIn') as FormControl; }
  get ageControl() { return this.fitnessForm.get('age') as FormControl; }
  get neckCmControl() { return this.fitnessForm.get('neckCm') as FormControl; }
  get waistCmControl() { return this.fitnessForm.get('waistCm') as FormControl; }
  get hipCmControl() { return this.fitnessForm.get('hipCm') as FormControl; }
  get neckInControl() { return this.fitnessForm.get('neckIn') as FormControl; }
  get waistInControl() { return this.fitnessForm.get('waistIn') as FormControl; }
  get hipInControl() { return this.fitnessForm.get('hipIn') as FormControl; }

  public bmi: number | null = null;
  public bmr: number | null = null;
  public targetCalories: number | null = null;
  public idealWeightKg: number | null = null;
  public idealWeightLb: number | null = null;
  public bodyFatPercentage: number | null = null;
  public adjustedBodyWeight: number | null = null;
  public adjustedBodyWeightLb: number | null = null;

  constructor() { }

  ngOnInit(): void {
    this.fitnessForm.valueChanges.subscribe(() => this.calculate());
    this.calculate();
    this.weightKgControl.valueChanges.subscribe(() => this.updateWeightInLbs());
    this.weightLbControl.valueChanges.subscribe(() => this.updateWeightInKgs());
    this.heightCmControl.valueChanges.subscribe(() => this.updateImperialHeight());
    this.heightFtControl.valueChanges.subscribe(() => this.updateMetricHeight());
    this.heightInControl.valueChanges.subscribe(() => this.updateMetricHeight());
    this.neckCmControl.valueChanges.subscribe(() => this.updateInchesFromCm('neckCm', 'neckIn'));
    this.waistCmControl.valueChanges.subscribe(() => this.updateInchesFromCm('waistCm', 'waistIn'));
    this.hipCmControl.valueChanges.subscribe(() => this.updateInchesFromCm('hipCm', 'hipIn'));
    this.neckInControl.valueChanges.subscribe(() => this.updateCmFromInches('neckIn', 'neckCm'));
    this.waistInControl.valueChanges.subscribe(() => this.updateCmFromInches('waistIn', 'waistCm'));
    this.hipInControl.valueChanges.subscribe(() => this.updateCmFromInches('hipIn', 'hipCm'));
  }

  get isMetric(): boolean {
    return this.fitnessForm.get('units')?.value === 'Metric';
  }

  get isMale(): boolean {
    return this.fitnessForm.get('sex')?.value === 'Male';
  }

  get isCalculateDisabled(): boolean {
    const values = this.fitnessForm.value;
    const height = values.heightCm || (values.heightFt && values.heightIn);
    const weight = values.weightKg || values.weightLb;
    const sex = values.sex;

    const hasWeightAndHeight = weight && height;
    const hasSexAndHeight = sex && height;

    return !(hasWeightAndHeight || hasSexAndHeight);
  }

  get resultsAvailable(): boolean {
    return this.bmi !== null || this.bmr !== null || this.targetCalories !== null || this.idealWeightKg !== null || this.bodyFatPercentage !== null;
  }

  calculate() {
    this.bmi = null;
    this.bmr = null;
    this.targetCalories = null;
    this.idealWeightKg = null;
    this.idealWeightLb = null;
    this.bodyFatPercentage = null;
    this.adjustedBodyWeight = null;
    this.adjustedBodyWeightLb = null;

    const formValue = this.fitnessForm.getRawValue();

    this._calculateBMI(formValue);
    this._calculateIdealAndAdjustedWeight(formValue);
    this._calculateBMRAndCalories(formValue);
    this._calculateBodyFat(formValue);
  }

  private _calculateBMI({ weightKg, heightCm }: any) {
    if (weightKg && heightCm) {
      this.bmi = this.calculateBMI(weightKg, heightCm);
    }
  }

  private _calculateIdealAndAdjustedWeight({ sex, heightCm, weightKg }: any) {
    if (sex && heightCm) {
      this.idealWeightKg = this.calculateIdealWeight(sex as Sex, heightCm);
      if (this.idealWeightKg) {
        this.idealWeightLb = this.idealWeightKg * 2.20462;

        if (weightKg) {
          this.adjustedBodyWeight = this.calculateAdjustedBodyWeight(weightKg, this.idealWeightKg);
          if (this.adjustedBodyWeight) {
            this.adjustedBodyWeightLb = this.adjustedBodyWeight * 2.20462;
          }
        }
      }
    }
  }

  private _calculateBMRAndCalories({ weightKg, heightCm, age, sex, activityLevel, goal }: any) {
    if (weightKg && heightCm && (age !== null) && sex) {
      this.bmr = 10 * weightKg + 6.25 * heightCm - 5 * age + bmrOffset[sex as Sex];
      if (activityLevel && this.bmr !== null) {
        const caloriesNeeded = this.bmr * activityLevelMultipliers[activityLevel as ActivityLevel];
        if (goal) {
          this.targetCalories = caloriesNeeded + goalModifiers[goal as Goal];
        }
      }
    }
  }

  private _calculateBodyFat({ sex, heightCm, neckCm, waistCm, hipCm }: any) {
    if (sex && heightCm && neckCm && waistCm) {
      this.bodyFatPercentage = this.calculateBodyFatPercentage(sex as Sex, heightCm, neckCm, waistCm, hipCm);
    }
  }

  calculateBMI(weightKg: number, heightCm: number): number {
    const heightInMeters = heightCm / 100;
    const bmi = weightKg / (heightInMeters * heightInMeters);
    return bmi;
  }

  calculateIdealWeight(sex: Sex, heightCm: number): number {
    const inchesOver5Feet = heightCm / 2.54 - 60;
    let idealWeight = 0;
    if (sex === Sex.Male) {
      idealWeight = 56.2 + 1.41 * inchesOver5Feet;
    } else {
      idealWeight = 53.1 + 1.36 * inchesOver5Feet;
    }
    return idealWeight;
  }

  calculateMaleBodyFatPercentage(heightCm: number, neckCm: number, waistCm: number) {
      const logArgument = waistCm - neckCm;
      return logArgument > 0 ? 495 / (1.0324 - 0.19077 * Math.log10(logArgument) + 0.15456 * Math.log10(heightCm)) - 450 : null;
  }

  calculateFemaleBodyFatPercentage(heightCm: number, neckCm: number, waistCm: number, hipCm: number) {
    const logArgument = waistCm + hipCm - neckCm;
    return logArgument > 0 ? 495 / (1.29579 - 0.35004 * Math.log10(logArgument) + 0.22100 * Math.log10(heightCm)) - 450 : null;
  }

  calculateBodyFatPercentage(sex: Sex, heightCm: number, neckCm: number, waistCm: number, hipCm: number | null): number | null {
    if (heightCm <= 0) return null;
    let bodyFatPercentage: number | null = null;
    if (sex === Sex.Male) {
      bodyFatPercentage = this.calculateMaleBodyFatPercentage(heightCm, neckCm, waistCm);
    } else {
      if (!hipCm) return null;
      bodyFatPercentage = this.calculateFemaleBodyFatPercentage(heightCm, neckCm, waistCm, hipCm)
    }
    if (bodyFatPercentage !== null && (bodyFatPercentage < 0 || bodyFatPercentage > 100)) {
      return null;
    }
    return bodyFatPercentage;
  }

  checkForm(formName: any) {
    const obj = this.fitnessForm.get(formName);
    return obj!.invalid && (obj!.dirty || obj!.touched);
  }

  updateWeightInLbs() {
    this.fitnessForm.get('weightLb')!.setValue(this.fitnessForm.get('weightKg')!.value / 0.453592, { emitEvent: false });
  }

  updateWeightInKgs() {
    this.fitnessForm.get('weightKg')!.setValue(this.fitnessForm.get('weightLb')!.value * 0.453592, { emitEvent: false });
  }

  updateImperialHeight() {
    const totalInches = this.fitnessForm.get('heightCm')?.value / 2.54;
    this.fitnessForm.get('heightFt')?.setValue(Math.floor(totalInches / 12), { emitEvent: false });
    this.fitnessForm.get('heightIn')?.setValue(Math.round(totalInches % 12), { emitEvent: false });
  }

  updateMetricHeight() {
    const totalInches = this.fitnessForm.get('heightFt')?.value * 12 + this.fitnessForm.get('heightIn')?.value;
    this.fitnessForm.get('heightCm')?.setValue(totalInches * 2.54, { emitEvent: false });
  }

  updateInchesFromCm(cmControlName: string, inControlName: string) {
    const cmValue = this.fitnessForm.get(cmControlName)!.value;
    this.fitnessForm.get(inControlName)!.setValue(cmValue / 2.54, { emitEvent: false });
  }

  updateCmFromInches(inControlName: string, cmControlName: string) {
    const inValue = this.fitnessForm.get(inControlName)!.value;
    this.fitnessForm.get(cmControlName)!.setValue(inValue * 2.54, { emitEvent: false });
  }

  calculateAdjustedBodyWeight(actualWeight: number, idealWeight: number): number {
    return idealWeight + 0.4 * (actualWeight - idealWeight);
  }
}
