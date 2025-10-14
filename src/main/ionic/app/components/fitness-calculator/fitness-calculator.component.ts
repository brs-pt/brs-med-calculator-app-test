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
import { addIcons } from 'ionicons';
import { barbellOutline } from 'ionicons/icons';
import {
  getFormValues,
  hasNullValues
} from '../../utils/common/form-values.utils';
import {
  inchesSupValidator,
  integerValidator,
  positiveValidator
} from '../../utils/common/validators.utils';
import { BsaPipe } from '../../utils/fitness-calculator/bsa.pipe';
import {
  ActivityLevel,
  Goal,
  Sex
} from '../../utils/fitness-calculator/fitness-calculator.enums';
import {
  RunningWorkoutLevel,
  WeightliftingWorkoutLevel,
  WorkoutData,
  WorkoutLevels
} from '../../utils/fitness-calculator/fitness-calculator.models';
import {
  calculateAdjustedBodyWeight,
  calculateBMI,
  calculateBMR,
  calculateBoydBSA,
  calculateDuBoisBSA,
  calculateFemaleBodyFatPercentage,
  calculateFujimotoBSA,
  calculateGehanGeorge,
  calculateHaycockBSA,
  calculateIdealWeight,
  calculateMacros,
  calculateMaleBodyFatPercentage,
  calculateMostellerBSA,
  calculateSchlichBSA,
  calculateTakahiraBSA,
  calculateTargetCalories
} from '../../utils/fitness-calculator/fitness-calculator.utils';
import {
  activityLevelValue,
  WORKOUT_DATA,
  workoutActivityLevelMap
} from '../../utils/fitness-calculator/workout.data';
import {
  getWorkoutLevelName,
  getWorkoutLevels,
  getWorkoutTypeName,
  isRunningWorkoutLevel,
  isWeightliftingWorkoutLevel,
  objectKeys
} from '../../utils/fitness-calculator/workout.utils';
import { FormFieldComponent } from '../form-field/form-field.component';

const KG_PER_LB = 0.453592;
const CM_PER_INCHES = 2.54;
const INCHES_PER_FOOT = 12;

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
  public objectKeys = objectKeys;
  public getWorkoutTypeName = getWorkoutTypeName;
  public getWorkoutLevels = getWorkoutLevels;
  public getWorkoutLevelName = getWorkoutLevelName;
  public isRunningWorkoutLevel = isRunningWorkoutLevel;
  public isWeightliftingWorkoutLevel = isWeightliftingWorkoutLevel;

  fitnessForm: FormGroup = new FormGroup(
    {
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
    }
  );

  workoutForm: FormGroup = new FormGroup(
    {
      workoutType: new FormControl(null),
      experienceLevel: new FormControl(null),
    }
  );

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
  get activityLevelControl() { return this.fitnessForm.get('activityLevel') as FormControl; }

  get workoutTypeControl() { return this.workoutForm.get('workoutType') as FormControl; }
  get experienceLevelControl() { return this.workoutForm.get('experienceLevel') as FormControl; }

  public bmi: number | null = null;
  public bmr: number | null = null;
  public targetCalories: number | null = null;
  public idealWeightKg: number | null = null;
  public idealWeightLb: number | null = null;
  public bodyFatPercentage: number | null = null;
  public adjustedBodyWeightKg: number | null = null;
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
    this.activityLevelControl.valueChanges.subscribe(() => this.checkActivityLevelWarning());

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
    const activityLevel = this.activityLevelControl.value;

    if (!hasNullValues(workoutType, experienceLevel, activityLevel)) {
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

    if (hasNullValues(type, WORKOUT_DATA[type], level, WORKOUT_DATA[type].levels[level])) {
      this.selectedWorkout = null;
    } else {
      this.selectedWorkout = WORKOUT_DATA[type].levels[level];
    }
  }

  get isMetric(): boolean {
    return this.fitnessForm.get('units')?.value === 'Metric';
  }

  get isMale(): boolean {
    return this.fitnessForm.get('sex')?.value === 'Male';
  }

  calculate() {
    this.bmi = null;
    this.bmr = null;
    this.targetCalories = null;
    this.idealWeightKg = null;
    this.idealWeightLb = null;
    this.bodyFatPercentage = null;
    this.adjustedBodyWeightKg = null;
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

    const formValues = getFormValues(this.fitnessForm);

    this._calculateBMI(formValues);
    this._calculateIdealAndAdjustedWeight(formValues);
    this._calculateBMRAndCalories(formValues);
    this._calculateBodyFat(formValues);
    this._calculateBSA(formValues);
  }

  private _calculateMacros(goal: Goal) {
    if (this.targetCalories === null) {
      this.proteinGrams = null;
      this.carbGrams = null;
      this.fatGrams = null;
      this.saturatedFatGrams = null;
      this.unsaturatedFatGrams = null;
    } else {
      const macros = calculateMacros(this.targetCalories, goal);
      this.proteinGrams = macros.proteinGrams;
      this.carbGrams = macros.carbGrams;
      this.fatGrams = macros.fatGrams;
      this.saturatedFatGrams = macros.saturatedFatGrams;
      this.unsaturatedFatGrams = macros.unsaturatedFatGrams;
    }
  }

  private _calculateBMI({ weightKg, heightCm }: any) {
    if (hasNullValues(weightKg, heightCm)) {
      this.bmi = null;
    } else {
      this.bmi = calculateBMI(weightKg, heightCm);
    }
  }

  private _calculateIdealAndAdjustedWeight({ sex, heightCm, weightKg }: any) {
    if (hasNullValues(heightCm, sex)) {
      this.idealWeightKg = null;
      this.idealWeightLb = null;
      this.adjustedBodyWeightKg = null;
      this.adjustedBodyWeightLb = null;
    } else {
      this.idealWeightKg = calculateIdealWeight(sex as Sex, heightCm);
      this.adjustedBodyWeightKg = calculateAdjustedBodyWeight(weightKg, this.idealWeightKg);
      this.idealWeightLb = this.idealWeightKg * 2.20462;
      this.adjustedBodyWeightLb = this.adjustedBodyWeightKg * 2.20462;
    }
  }

  private _calculateBMRAndCalories({ weightKg, heightCm, age, sex, activityLevel, goal }: any) {
    if (hasNullValues(weightKg, heightCm, age, sex)) {
      this.bmr = null;
    } else {
      this.bmr = calculateBMR(weightKg, heightCm, age, sex);
    }
    if (hasNullValues(this.bmr, activityLevel, goal)) {
      this.targetCalories = null;
    } else {
      this.targetCalories = calculateTargetCalories(this.bmr!, activityLevel, goal);
      this._calculateMacros(goal);
    }
  }

  private _calculateBodyFat({ sex, heightCm, neckCm, waistCm, hipCm }: any) {
    if (hasNullValues(sex, heightCm, neckCm, waistCm)) {
      this.bodyFatPercentage = null;
    } else {
      switch (sex as Sex) {
        case Sex.Male:
          this.bodyFatPercentage = calculateMaleBodyFatPercentage(heightCm, neckCm, waistCm);
          break;
        case Sex.Female:
          if (hipCm === null) {
            this.bodyFatPercentage = null;
          } else {
            this.bodyFatPercentage = calculateFemaleBodyFatPercentage(heightCm, neckCm, waistCm, hipCm);
          }
          break;
      }
    }
  }

  private _calculateBSA({ weightKg, heightCm, sex }: any) {
    if (hasNullValues(weightKg, heightCm)) {
      this.bsaDuBois = null;
      this.bsaMosteller = null;
      this.bsaHaycock = null;
      this.bsaGehanGeorge = null;
      this.bsaBoyd = null;
      this.bsaFujimoto = null;
      this.bsaTakahira = null;
      this.bsaSchlich = null;
    } else {
      this.bsaDuBois = calculateDuBoisBSA(weightKg, heightCm);
      this.bsaMosteller = calculateMostellerBSA(weightKg, heightCm);
      this.bsaHaycock = calculateHaycockBSA(weightKg, heightCm);
      this.bsaGehanGeorge = calculateGehanGeorge(weightKg, heightCm);
      this.bsaBoyd = calculateBoydBSA(weightKg, heightCm);
      this.bsaFujimoto = calculateFujimotoBSA(weightKg, heightCm);
      this.bsaTakahira = calculateTakahiraBSA(weightKg, heightCm);
      if (hasNullValues(sex)) {
        this.bsaSchlich = null;
      } else {
        this.bsaSchlich = calculateSchlichBSA(weightKg, heightCm, sex);
      }
    }
  }

  _convertOptionalValue(convertionRule: (value: number) => number, value: number | null) {
    if (value === null) {
      return null;
    } else {
      return convertionRule(value);
    }
  }

  updateWeightInLbs() {
    this.weightLbControl.setValue(this._convertOptionalValue((weightInKg)=> weightInKg / KG_PER_LB, this.weightKgControl.value), { emitEvent: false });
  }

  updateWeightInKgs() {
    this.weightKgControl.setValue(this._convertOptionalValue((weightInLb) => weightInLb * KG_PER_LB, this.weightLbControl.value), { emitEvent: false });
  }

  updateImperialHeight() {
    const totalInches = this._convertOptionalValue((heightInCm) => heightInCm / CM_PER_INCHES, this.heightCmControl.value);
    this.heightFtControl.setValue(this._convertOptionalValue((inches) => Math.floor(inches / INCHES_PER_FOOT), totalInches), { emitEvent: false });
    this.heightInControl.setValue(this._convertOptionalValue((inches) => inches % INCHES_PER_FOOT, totalInches), { emitEvent: false });
  }

  updateMetricHeight() {
    let totalInches = this._convertOptionalValue((heightInFeet) => heightInFeet * INCHES_PER_FOOT, this.heightFtControl.value);
    totalInches += this.heightInControl.value;
    this.heightCmControl.setValue(this._convertOptionalValue((heightInIn) => heightInIn * CM_PER_INCHES, totalInches), { emitEvent: false });
  }

  updateInchesFromCm(cmControlName: string, inControlName: string) {
    const cmValue = this.fitnessForm.get(cmControlName)!.value;
    this.fitnessForm.get(inControlName)!.setValue(this._convertOptionalValue((lengthInCm)=> lengthInCm / CM_PER_INCHES, cmValue), { emitEvent: false });
  }

  updateCmFromInches(inControlName: string, cmControlName: string) {
    const inValue = this.fitnessForm.get(inControlName)!.value;
    this.fitnessForm.get(cmControlName)!.setValue(this._convertOptionalValue((lengthInIn)=> lengthInIn * CM_PER_INCHES, inValue), { emitEvent: false });
  }
}
