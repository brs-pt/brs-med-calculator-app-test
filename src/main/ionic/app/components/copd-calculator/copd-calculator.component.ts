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
  IonItem,
  IonLabel,
  IonNote,
  IonRow,
  IonSelect,
  IonSelectOption,
  IonTitle,
  IonToolbar
} from '@ionic/angular/standalone';
import { FormFieldComponent } from '../form-field/form-field.component';

@Component({
  selector: 'app-copd-calculator',
  templateUrl: './copd-calculator.component.html',
  styleUrls: ['./copd-calculator.component.scss'],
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
export class CopdCalculatorComponent implements OnInit {

  bodeIndexForm: FormGroup = new FormGroup({
    weight: new FormControl(null, [Validators.required, Validators.min(0)]),
    height: new FormControl(null, [Validators.required, Validators.min(0)]),
    fev1: new FormControl(null, [Validators.required, Validators.min(0)]),
    walkDistance: new FormControl(null, [Validators.required, Validators.min(0)]),
    mrcDyspnea: new FormControl(null, [Validators.required, Validators.min(0), Validators.max(4)]),
  });

  get weightControl() { return this.bodeIndexForm.get('weight') as FormControl; }
  get heightControl() { return this.bodeIndexForm.get('height') as FormControl; }
  get fev1Control() { return this.bodeIndexForm.get('fev1') as FormControl; }
  get walkDistanceControl() { return this.bodeIndexForm.get('walkDistance') as FormControl; }
  get mrcDyspneaControl() { return this.bodeIndexForm.get('mrcDyspnea') as FormControl; }

  // Results
  bodeScore: number | null = null;
  bodeSurvivalRate: number | null = null;
  bmi: number | null = null;

  constructor() { }

  ngOnInit(): void {
    this.bodeIndexForm.valueChanges.subscribe(() => this.calculate());
    this.calculate();
  }

  calculate() {
    const formValues: { [key: string]: any } = {};
    for (const key of Object.keys(this.bodeIndexForm.controls)) {
      const control = this.bodeIndexForm.get(key);
      formValues[key] = control?.valid ? control.value : null;
    }
    this.calculateBodeIndex(formValues);
  }

  private calculateBodeIndex({ weight, height, fev1, walkDistance, mrcDyspnea }: any) {
    this.bodeScore = null;
    this.bodeSurvivalRate = null;
    this.bmi = null;

    if (weight === null || height === null || fev1 === null || walkDistance === null || mrcDyspnea === null) {
      return;
    }

    // Calculate BMI
    const heightInMeters = height / 100;
    this.bmi = weight / (heightInMeters * heightInMeters);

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
    if (this.bmi <= 21) {
      score += 1;
    }

    this.bodeScore = score;

    // Survival rate
    if (score >= 7) {
      this.bodeSurvivalRate = 18;
    } else if (score >= 5 && score <= 6) {
      this.bodeSurvivalRate = 57;
    } else if (score >= 3 && score <= 4) {
      this.bodeSurvivalRate = 67;
    } else if (score >= 0 && score <= 2) {
      this.bodeSurvivalRate = 80;
    }
  }
}
