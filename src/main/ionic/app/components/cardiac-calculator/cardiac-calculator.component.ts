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
  IonCheckbox,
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
import { heartOutline } from 'ionicons/icons';
import { integerValidator } from '../../utils/calculator.utils';
import { FormFieldComponent } from '../form-field/form-field.component';
import { calculateAscvdRisk } from './ascvd-risk.utils';
import {
  calculateFraminghamPoints,
  calculateFraminghamRiskFromPoints,
  calculateHeartAge
} from './framingham-risk.utils';

@Component({
  selector: 'app-cardiac-calculator',
  templateUrl: './cardiac-calculator.component.html',
  styleUrls: ['./cardiac-calculator.component.scss'],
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
    IonCheckbox,
    IonIcon,
    ReactiveFormsModule,
  ]
})
export class CardiacCalculatorComponent implements OnInit {

  cardiacForm: FormGroup = new FormGroup({
    // QTc
    qtInterval: new FormControl(null, [Validators.min(0)]),
    heartRate: new FormControl(null, [Validators.min(0)]),

    // Framingham & ASCVD
    age: new FormControl(null, [Validators.required, Validators.min(0), integerValidator()]),
    sex: new FormControl(null, [Validators.required]),
    race: new FormControl(null),
    totalCholesterol: new FormControl(null, [Validators.required, Validators.min(0)]),
    hdlCholesterol: new FormControl(null, [Validators.required, Validators.min(0)]),
    framinghamSystolicBP: new FormControl(null, [Validators.required, Validators.min(0)]),
    onHypertensionTreatment: new FormControl(false),
    isSmoker: new FormControl(false),
    hasDiabetes: new FormControl(false),

    // MAP
    mapSystolicBP: new FormControl(null, [Validators.required, Validators.min(0)]),
    mapDiastolicBP: new FormControl(null, [Validators.required, Validators.min(0)]),

    // Cardiac Axis
    leadI: new FormControl(null, [Validators.required]),
    leadAVF: new FormControl(null, [Validators.required]),

    // Lee Index
    isHighRiskSurgery: new FormControl(false),
    hasHistoryOfIschemicHeartDisease: new FormControl(false),
    hasHistoryOfCongestiveHeartFailure: new FormControl(false),
    hasHistoryOfCerebrovascularDisease: new FormControl(false),
    isUsingInsulin: new FormControl(false),
    hasPreoperativeCreatinineGreaterThan2: new FormControl(false),
  });

  get qtIntervalControl() { return this.cardiacForm.get('qtInterval') as FormControl; }
  get heartRateControl() { return this.cardiacForm.get('heartRate') as FormControl; }
  get ageControl() { return this.cardiacForm.get('age') as FormControl; }
  get totalCholesterolControl() { return this.cardiacForm.get('totalCholesterol') as FormControl; }
  get hdlCholesterolControl() { return this.cardiacForm.get('hdlCholesterol') as FormControl; }
  get framinghamSystolicBPControl() { return this.cardiacForm.get('framinghamSystolicBP') as FormControl; }
  get mapSystolicBPControl() { return this.cardiacForm.get('mapSystolicBP') as FormControl; }
  get mapDiastolicBPControl() { return this.cardiacForm.get('mapDiastolicBP') as FormControl; }

  get sexControl() { return this.cardiacForm.get('sex') as FormControl; }
  get leadIControl() { return this.cardiacForm.get('leadI') as FormControl; }
  get leadAVFControl() { return this.cardiacForm.get('leadAVF') as FormControl; }

  // Results
  qtcBazettResult: number | null = null;
  qtcFridericiaResult: number | null = null;
  qtcHodgesResult: number | null = null;
  qtcFraminghamResult: number | null = null;
  framinghamResult: string | null = null;
  framinghamHeartAge: string | null = null;
  ascvdRisk: number | null = null;
  mapResult: number | null = null;
  cardiacAxisResult: string | null = null;
  leeScore: number | null = null;
  leeRiskPercentage: number | null = null;
  showFraminghamAgeWarning: boolean = false;

  constructor() {
    addIcons({ 'heart-outline': heartOutline });
  }

  ngOnInit(): void {
    this.cardiacForm.valueChanges.subscribe(() => this.calculate());
    this.calculate();
  }

  calculate() {
    const formValues: { [key: string]: any } = {};
    for (const key of Object.keys(this.cardiacForm.controls)) {
      const control = this.cardiacForm.get(key);
      formValues[key] = control?.valid ? control.value : null;
    }

    this.calculateQTc(formValues);
    this.calculateMAP(formValues);
    this.calculateCardiacAxis(formValues);
    this.calculateFraminghamRisk(formValues);
    this.calculateAscvdRisk(formValues);
    this.calculateLeeIndex(formValues);
  }

  private calculateLeeIndex(formValues: any): void {
    const riskFactors = [
      formValues.isHighRiskSurgery,
      formValues.hasHistoryOfIschemicHeartDisease,
      formValues.hasHistoryOfCongestiveHeartFailure,
      formValues.hasHistoryOfCerebrovascularDisease,
      formValues.isUsingInsulin,
      formValues.hasPreoperativeCreatinineGreaterThan2
    ];

    this.leeScore = riskFactors.filter(Boolean).length;

    const riskMap: { [key: number]: number } = {
      0: 0.4,
      1: 0.9,
      2: 6.6,
    };

    this.leeRiskPercentage = this.leeScore >= 3 ? 11 : riskMap[this.leeScore];
  }

  private calculateAscvdRisk({ age, sex, race, totalCholesterol, hdlCholesterol, framinghamSystolicBP, onHypertensionTreatment, isSmoker, hasDiabetes }: any) {
    if (age === null || sex === null || race === null || totalCholesterol === null || hdlCholesterol === null || framinghamSystolicBP === null) {
      this.ascvdRisk = null;
    } else {
      this.ascvdRisk = calculateAscvdRisk(age, sex, race, totalCholesterol, hdlCholesterol, framinghamSystolicBP, onHypertensionTreatment, isSmoker, hasDiabetes);
    }
  }

  private calculateFraminghamRisk({ age, sex, totalCholesterol, hdlCholesterol, framinghamSystolicBP, isSmoker, hasDiabetes, onHypertensionTreatment }: any) {
    if (age === null || sex === null || totalCholesterol === null || hdlCholesterol === null || framinghamSystolicBP === null) {
      this.showFraminghamAgeWarning = false;
      this.framinghamResult = null;
      this.framinghamHeartAge = null;
    } else {
      this.showFraminghamAgeWarning = (age < 30 || age > 74);
      const points = calculateFraminghamPoints(age, sex, hdlCholesterol, totalCholesterol, framinghamSystolicBP, onHypertensionTreatment, isSmoker, hasDiabetes);
      this.framinghamResult = calculateFraminghamRiskFromPoints(points, sex)
      this.framinghamHeartAge = calculateHeartAge(points, sex);
    }
  }

  private calculateQTc({ qtInterval, heartRate }: any) {
    this.qtcBazettResult = null;
    this.qtcFridericiaResult = null;
    this.qtcHodgesResult = null;
    this.qtcFraminghamResult = null;

    if (qtInterval !== null && heartRate !== null && qtInterval * heartRate < 60000) {
      const rrInterval = 60 / heartRate;
      this.qtcBazettResult = qtInterval / Math.sqrt(rrInterval);
      this.qtcFridericiaResult = qtInterval / Math.cbrt(rrInterval);
      this.qtcHodgesResult = qtInterval + 1.75 * (heartRate - 60);
      this.qtcFraminghamResult = qtInterval + 154 * (1 - rrInterval);
    }
  }

  private calculateMAP({ mapSystolicBP, mapDiastolicBP }: any) {
    this.mapResult = null;
    if (mapSystolicBP && mapDiastolicBP) {
      this.mapResult = mapDiastolicBP + (mapSystolicBP - mapDiastolicBP) / 3;
    }
  }

  private calculateCardiacAxis({ leadI, leadAVF }: any) {
    this.cardiacAxisResult = null;
    if (leadI === 'positive' && leadAVF === 'positive') {
      this.cardiacAxisResult = 'Normal Axis (0° to +90°)';
    } else if (leadI === 'positive' && leadAVF === 'negative') {
      this.cardiacAxisResult = 'Left Axis Deviation (-1° to -90°)';
    } else if (leadI === 'negative' && leadAVF === 'positive') {
      this.cardiacAxisResult = 'Right Axis Deviation (+91° to +180°)';
    } else if (leadI === 'negative' && leadAVF === 'negative') {
      this.cardiacAxisResult = 'Extreme Axis Deviation (-91° to -180°)';
    }
  }
}
