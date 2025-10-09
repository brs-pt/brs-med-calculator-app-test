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
  IonGrid,
  IonHeader,
  IonIcon,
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
import {
  activityLevelMultipliers,
  bmrOffset,
  calculateAdjustedBodyWeight,
  calculateBMI,
  calculateBodyFatPercentage,
  calculateIdealWeight,
  goalModifiers,
  inchesSupValidator,
  integerValidator,
  positiveValidator
} from '../../utils/calculator.utils';
import { FormFieldComponent } from '../form-field/form-field.component';
import {
  ActivityLevel,
  Goal,
  Sex
} from './fitness-calculator.enums';

import { addIcons } from 'ionicons';
import { barbellOutline } from 'ionicons/icons';
import { BsaPipe } from '../../utils/bsa.pipe';
import { WORKOUT_DATA } from './fitness-calculator.data';
import {
  RunningWorkoutLevel,
  WeightliftingWorkoutLevel,
  WorkoutData,
  WorkoutLevels
} from './fitness-calculator.models';


const workoutActivityLevelMap: any = {
  running: {
    beginner: ActivityLevel.LightlyActive,
    intermediate: ActivityLevel.ModeratelyActive,
    advanced: ActivityLevel.VeryActive,
  },
  weightlifting: {
    beginner: ActivityLevel.LightlyActive,
    intermediate: ActivityLevel.ModeratelyActive,
    advanced: ActivityLevel.VeryActive,
  }
};

const activityLevelValue: any = {
  [ActivityLevel.Sedentary]: 1,
  [ActivityLevel.LightlyActive]: 2,
  [ActivityLevel.ModeratelyActive]: 3,
  [ActivityLevel.VeryActive]: 4,
  [ActivityLevel.ExtraActive]: 5,
};

@Component({
  selector: 'app-fitness-calculator',
  templateUrl: './fitness-calculator.component.html',
  styleUrls: ['./fitness-calculator.component.scss'],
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
    IonIcon,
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
    BsaPipe,
  ]
})
export class FitnessCalculatorComponent implements OnInit {
  public Sex = Sex;
  public ActivityLevel = ActivityLevel;
  public Goal = Goal;
  public workoutData = WORKOUT_DATA;
  public showActivityLevelWarning = false;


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
    workoutType: new FormControl(null),
    experienceLevel: new FormControl(null),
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
  get workoutTypeControl() { return this.fitnessForm.get('workoutType') as FormControl; }
  get experienceLevelControl() { return this.fitnessForm.get('experienceLevel') as FormControl; }

  public bmi: number | null = null;
  public bmr: number | null = null;
  public targetCalories: number | null = null;
  public idealWeightKg: number | null = null;
  public idealWeightLb: number | null = null;
  public bodyFatPercentage: number | null = null;
  public adjustedBodyWeight: number | null = null;
  public adjustedBodyWeightLb: number | null = null;
  public proteinGrams: number | null = null;
  public carbGrams: number | null = null;
  public fatGrams: number | null = null;
  public saturatedFatGrams: number | null = null;
  public unsaturatedFatGrams: number | null = null;

  public bsaDuBois: number | null = null;
  public bsaMosteller: number | null = null;
  public bsaHaycock: number | null = null;
  public bsaGehanGeorge: number | null = null;
  public bsaBoyd: number | null = null;
  public bsaFujimoto: number | null = null;
  public bsaTakahira: number | null = null;
  public bsaSchlich: number | null = null;

  public selectedWorkout: RunningWorkoutLevel | WeightliftingWorkoutLevel | null = null;

  constructor() {
    addIcons({ 'barbell-outline': barbellOutline });
  }

  ngOnInit(): void {
    this._updateValidators(this.isMetric);
    this.calculate();

    this.fitnessForm.valueChanges.subscribe(() => { this.calculate() });

    this.fitnessForm.get('units')!.valueChanges.subscribe((value) => {
      this._updateValidators(value === 'Metric');
    });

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

    this.fitnessForm.get('activityLevel')!.valueChanges.subscribe(() => this.checkActivityLevelWarning());
    this.workoutTypeControl.valueChanges.subscribe(() => {
      this.experienceLevelControl.reset();
      this.updateSelectedWorkout();
      this.checkActivityLevelWarning();
    });
    this.experienceLevelControl.valueChanges.subscribe(() => {
      this.updateSelectedWorkout();
      this.checkActivityLevelWarning();
    });
  }

  private _updateValidators(isMetric: boolean): void {
    if (isMetric) {
      this.heightCmControl.setValidators([Validators.required, positiveValidator()]);
      this.weightKgControl.setValidators([Validators.min(0)]);

      this.heightFtControl.clearValidators();
      this.heightInControl.clearValidators();
      this.weightLbControl.clearValidators();
    } else {
      this.heightFtControl.setValidators([Validators.required, Validators.min(0), integerValidator()]);
      this.heightInControl.setValidators([Validators.required, Validators.min(0), inchesSupValidator(12)]);
      this.weightLbControl.setValidators([Validators.required, Validators.min(0)]);

      this.heightCmControl.clearValidators();
      this.weightKgControl.clearValidators();
    }
    this.heightCmControl.updateValueAndValidity();
    this.weightKgControl.updateValueAndValidity();
    this.heightFtControl.updateValueAndValidity();
    this.heightInControl.updateValueAndValidity();
    this.weightLbControl.updateValueAndValidity();
  }

  checkActivityLevelWarning() {
    const workoutType = this.workoutTypeControl.value;
    const experienceLevel = this.experienceLevelControl.value;
    const activityLevel = this.fitnessForm.get('activityLevel')!.value;

    if (workoutType && experienceLevel && activityLevel) {
      const minActivityLevel = workoutActivityLevelMap[workoutType]?.[experienceLevel];
      if (minActivityLevel) {
        this.showActivityLevelWarning = activityLevelValue[activityLevel] < activityLevelValue[minActivityLevel];
      } else {
        this.showActivityLevelWarning = false;
      }
    } else {
      this.showActivityLevelWarning = false;
    }
  }

  updateSelectedWorkout() {
    const type = this.workoutTypeControl.value as keyof WorkoutData;
    const level = this.experienceLevelControl.value as keyof WorkoutLevels;

    if (type && level && WORKOUT_DATA[type] && WORKOUT_DATA[type].levels[level]) {
      this.selectedWorkout = WORKOUT_DATA[type].levels[level];
    } else {
      this.selectedWorkout = null;
    }
  }

  objectKeys<T extends object>(obj: T): Array<keyof T> {
    return Object.keys(obj) as Array<keyof T>;
  }

  getWorkoutTypeName(workoutTypeKey: keyof WorkoutData): string {
    return WORKOUT_DATA[workoutTypeKey].name;
  }

  getWorkoutLevels(workoutTypeKey: keyof WorkoutData): Array<keyof WorkoutLevels> {
    return this.objectKeys(WORKOUT_DATA[workoutTypeKey].levels);
  }

  getWorkoutLevelName(workoutTypeKey: keyof WorkoutData, levelKey: keyof WorkoutLevels): string {
    return WORKOUT_DATA[workoutTypeKey].levels[levelKey].name;
  }

  // Type guard for RunningWorkoutLevel
  isRunningWorkoutLevel(workout: RunningWorkoutLevel | WeightliftingWorkoutLevel): workout is RunningWorkoutLevel {
    return (workout as RunningWorkoutLevel).schedule !== undefined;
  }

  // Type guard for WeightliftingWorkoutLevel
  isWeightliftingWorkoutLevel(workout: RunningWorkoutLevel | WeightliftingWorkoutLevel): workout is WeightliftingWorkoutLevel {
    return (workout as WeightliftingWorkoutLevel).workouts !== undefined;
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
    this.proteinGrams = null;
    this.carbGrams = null;
    this.fatGrams = null;
    this.saturatedFatGrams = null;
    this.unsaturatedFatGrams = null;
    this.bsaDuBois = null;
    this.bsaMosteller = null;
    this.bsaHaycock = null;
    this.bsaGehanGeorge = null;
    this.bsaBoyd = null;
    this.bsaFujimoto = null;
    this.bsaTakahira = null;
    this.bsaSchlich = null;

    const formValues: { [key: string]: any } = {};
    for (const key of Object.keys(this.fitnessForm.controls)) {
      const control = this.fitnessForm.get(key);
      formValues[key] = control?.valid ? control.value : null;
    }

    const formValue = formValues;

    this._calculateBMI(formValue);
    this._calculateIdealAndAdjustedWeight(formValue);
    this._calculateBMRAndCalories(formValue);
    this._calculateBodyFat(formValue);
    this._calculateBSA(formValue);

    if (this.targetCalories && formValue['goal']) {
      this._calculateMacros(this.targetCalories, formValue['goal']);
    }
  }

  private _calculateMacros(calories: number, goal: Goal) {
    let proteinRatio, carbRatio, fatRatio;

    switch (goal) {
      case Goal.LoseWeight:
        proteinRatio = 0.4;
        carbRatio = 0.4;
        fatRatio = 0.2;
        break;
      case Goal.GainWeight:
        proteinRatio = 0.35;
        carbRatio = 0.45;
        fatRatio = 0.2;
        break;
      case Goal.MaintainWeight:
      default:
        proteinRatio = 0.3;
        carbRatio = 0.4;
        fatRatio = 0.3;
        break;
    }

    this.proteinGrams = (calories * proteinRatio) / 4;
    this.carbGrams = (calories * carbRatio) / 4;
    this.fatGrams = (calories * fatRatio) / 9;

    // Saturated fat should be less than 10% of total calories
    this.saturatedFatGrams = (calories * 0.1) / 9;
    this.unsaturatedFatGrams = Math.max(0, this.fatGrams - this.saturatedFatGrams);
  }

  private _calculateBMI({ weightKg, heightCm }: any) {
    if (weightKg && heightCm) {
      this.bmi = calculateBMI(weightKg, heightCm);
    }
  }

  private _calculateIdealAndAdjustedWeight({ sex, heightCm, weightKg }: any) {
    if (sex && heightCm) {
      this.idealWeightKg = calculateIdealWeight(sex as Sex, heightCm);
      if (this.idealWeightKg) {
        this.idealWeightLb = this.idealWeightKg * 2.20462;

        if (weightKg) {
          this.adjustedBodyWeight = calculateAdjustedBodyWeight(weightKg, this.idealWeightKg);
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
      this.bodyFatPercentage = calculateBodyFatPercentage(sex as Sex, heightCm, neckCm, waistCm, hipCm);
    }
  }

  private _calculateBSA({ weightKg, heightCm, sex }: any) {
    if (weightKg && heightCm) {
      this.bsaDuBois = 0.007184 * Math.pow(weightKg, 0.425) * Math.pow(heightCm, 0.725);
      this.bsaMosteller = 0.016667 * Math.pow(weightKg, 0.5) * Math.pow(heightCm, 0.5);
      this.bsaHaycock = 0.024265 * Math.pow(weightKg, 0.5378) * Math.pow(heightCm, 0.3964);
      this.bsaGehanGeorge = 0.0235 * Math.pow(weightKg, 0.51456) * Math.pow(heightCm, 0.42246);
      this.bsaBoyd = 0.03330 * Math.pow(weightKg, (0.6157 - 0.0188 * Math.log10(weightKg))) * Math.pow(heightCm, 0.3);
      this.bsaFujimoto = 0.008883 * Math.pow(weightKg, 0.444) * Math.pow(heightCm, 0.663);
      this.bsaTakahira = 0.007241 * Math.pow(weightKg, 0.425) * Math.pow(heightCm, 0.725);

      if (sex) {
        if (sex === 'Male') {
          this.bsaSchlich = 0.000579479 * Math.pow(weightKg, 0.38) * Math.pow(heightCm, 1.24);
        } else { // Female
          this.bsaSchlich = 0.000975482 * Math.pow(weightKg, 0.46) * Math.pow(heightCm, 1.08);
        }
      }
    }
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
}
