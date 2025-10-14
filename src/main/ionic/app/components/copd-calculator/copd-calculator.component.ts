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
import {
  getFormValues,
  hasNullValues
} from '../../utils/common/form-values.utils';
import { positiveValidator } from '../../utils/common/validators.utils';
import {
  calculateBMI,
  calculateBodeScore,
  calculateSurvivalRate
} from '../../utils/copd-calculator/copd-calculator.utils';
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
    weight: new FormControl(null, [Validators.required, positiveValidator()]),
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
    this.bodeIndexForm.valueChanges.subscribe(() => this.calculateBodeIndex());
    this.calculateBodeIndex();
  }

  calculateBodeIndex() {
    this._calculateBodeIndex(getFormValues(this.bodeIndexForm));
  }

  private _calculateBodeIndex({ weight, height, fev1, walkDistance, mrcDyspnea }: any) {
    if (hasNullValues(weight, height, fev1, walkDistance, mrcDyspnea)) {
      this.bmi = null;
      this.bodeScore = null;
      this.bodeSurvivalRate = null;
    } else {
      this.bmi = calculateBMI(height, weight);
      this.bodeScore = calculateBodeScore(fev1, walkDistance, mrcDyspnea, this.bmi);
      this.bodeSurvivalRate = calculateSurvivalRate(this.bodeScore);
    }
  }
}
