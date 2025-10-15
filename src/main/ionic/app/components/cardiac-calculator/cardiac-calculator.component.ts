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
import { calculateAscvdRisk } from '../../utils/cardiac-calculator/ascvd-risk.utils';
import { calculateCardiacAxis } from '../../utils/cardiac-calculator/cardiac-axis.utils';
import { LeadSign } from '../../utils/cardiac-calculator/cardiac-calculator.enums';
import {
  calculateFraminghamPoints,
  calculateFraminghamRiskFromPoints,
  calculateHeartAge
} from '../../utils/cardiac-calculator/framingham-risk.utils';
import {
  calculateLeeRiskPercentage,
  calculateLeeScore
} from '../../utils/cardiac-calculator/lee-index.utils';
import { calculateMAP } from '../../utils/cardiac-calculator/map.utils';
import {
  getRrInterval,
  qtcBazzetFormula,
  qtcFraminghamFormula,
  qtcFridericiaFormula,
  qtcHodgesFormula
} from '../../utils/cardiac-calculator/qt-corrected.utils';
import {
  getFormValues,
  hasNullValues
} from '../../utils/common/form-values.utils';
import { integerValidator } from '../../utils/common/validators.utils';
import { FormFieldComponent } from '../form-field/form-field.component';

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

  public LeadSign = LeadSign;

  qtcForm: FormGroup = new FormGroup(
    {
      qtInterval: new FormControl(null, [Validators.required, Validators.min(0)]),
      heartRate: new FormControl(null, [Validators.required, Validators.min(0)]),
    }
  )

  tenYearsRiskForm: FormGroup = new FormGroup(
    {
      age: new FormControl(null, [Validators.required, Validators.min(0), integerValidator()]),
      sex: new FormControl(null, [Validators.required]),
      race: new FormControl(null),
      totalCholesterol: new FormControl(null, [Validators.required, Validators.min(0)]),
      hdlCholesterol: new FormControl(null, [Validators.required, Validators.min(0)]),
      framinghamSystolicBP: new FormControl(null, [Validators.required, Validators.min(0)]),
      onHypertensionTreatment: new FormControl(false),
      isSmoker: new FormControl(false),
      hasDiabetes: new FormControl(false),
    }
  )

  mapForm: FormGroup = new FormGroup(
    {
      mapSystolicBP: new FormControl(null, [Validators.required, Validators.min(0)]),
      mapDiastolicBP: new FormControl(null, [Validators.required, Validators.min(0)]),
    }
  )

  cardiacAxisForm: FormGroup = new FormGroup(
    {
      leadI: new FormControl(null, [Validators.required]),
      leadAVF: new FormControl(null, [Validators.required]),
    }
  )

  leeForm: FormGroup = new FormGroup(
    {
      isHighRiskSurgery: new FormControl(false),
      hasHistoryOfIschemicHeartDisease: new FormControl(false),
      hasHistoryOfCongestiveHeartFailure: new FormControl(false),
      hasHistoryOfCerebrovascularDisease: new FormControl(false),
      isUsingInsulin: new FormControl(false),
      hasPreoperativeCreatinineGreaterThan2: new FormControl(false),
    }
  );

  get qtIntervalControl() { return this.qtcForm.get('qtInterval') as FormControl; }
  get heartRateControl() { return this.qtcForm.get('heartRate') as FormControl; }

  get ageControl() { return this.tenYearsRiskForm.get('age') as FormControl; }
  get totalCholesterolControl() { return this.tenYearsRiskForm.get('totalCholesterol') as FormControl; }
  get hdlCholesterolControl() { return this.tenYearsRiskForm.get('hdlCholesterol') as FormControl; }
  get framinghamSystolicBPControl() { return this.tenYearsRiskForm.get('framinghamSystolicBP') as FormControl; }
  get sexControl() { return this.tenYearsRiskForm.get('sex') as FormControl; }

  get mapSystolicBPControl() { return this.mapForm.get('mapSystolicBP') as FormControl; }
  get mapDiastolicBPControl() { return this.mapForm.get('mapDiastolicBP') as FormControl; }

  get leadIControl() { return this.cardiacAxisForm.get('leadI') as FormControl; }
  get leadAVFControl() { return this.cardiacAxisForm.get('leadAVF') as FormControl; }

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
    this.qtcForm.valueChanges.subscribe(() => this.calculateQTc());
    this.mapForm.valueChanges.subscribe(() => this.calculateMAP());
    this.cardiacAxisForm.valueChanges.subscribe(() => this.calculateCardiacAxis());
    this.tenYearsRiskForm.valueChanges.subscribe(() => this.calculateTenYearsRisk());
    this.leeForm.valueChanges.subscribe(() => this.calculateLeeIndex());
    this.calculateQTc();
    this.calculateMAP();
    this.calculateCardiacAxis();
    this.calculateTenYearsRisk();
    this.calculateLeeIndex();
  }

  private calculateQTc() {
    this._calculateQTc(getFormValues(this.qtcForm));
  }

  private calculateMAP() {
    this._calculateMAP(getFormValues(this.mapForm));
  }

  private calculateCardiacAxis() {
    this._calculateCardiacAxis(getFormValues(this.cardiacAxisForm));
  }

  private calculateTenYearsRisk() {
    const formValues = getFormValues(this.tenYearsRiskForm)
    this._calculateAscvdRisk(formValues);
    this._calculateFraminghamRisk(formValues);
  }

  private calculateLeeIndex() {
    this._calculateLeeIndex(getFormValues(this.leeForm));
  }

  private _calculateLeeIndex(formValues: any): void {
    this.leeScore = calculateLeeScore(formValues);
    this.leeRiskPercentage = calculateLeeRiskPercentage(this.leeScore);
  }

  private _calculateAscvdRisk(
    {
      age,
      sex,
      race,
      totalCholesterol,
      hdlCholesterol,
      framinghamSystolicBP,
      onHypertensionTreatment,
      isSmoker,
      hasDiabetes
    }: any
  ) {
    if (hasNullValues(age, sex, race, totalCholesterol, hdlCholesterol, framinghamSystolicBP)) {
      this.ascvdRisk = null;
    } else {
      this.ascvdRisk = calculateAscvdRisk(
        age,
        sex,
        race,
        totalCholesterol,
        hdlCholesterol,
        framinghamSystolicBP,
        onHypertensionTreatment,
        isSmoker,
        hasDiabetes
      );
    }
  }

  private _calculateFraminghamRisk(
    {
      age,
      sex,
      totalCholesterol,
      hdlCholesterol,
      framinghamSystolicBP,
      isSmoker,
      hasDiabetes,
      onHypertensionTreatment
    }: any
  ) {
    if (hasNullValues(age, sex, totalCholesterol, hdlCholesterol, framinghamSystolicBP)) {
      this.showFraminghamAgeWarning = false;
      this.framinghamResult = null;
      this.framinghamHeartAge = null;
    } else {
      this.showFraminghamAgeWarning = (age < 30 || age > 74);
      const points = calculateFraminghamPoints(
        age,
        sex,
        hdlCholesterol,
        totalCholesterol,
        framinghamSystolicBP,
        onHypertensionTreatment,
        isSmoker,
        hasDiabetes
      );
      this.framinghamResult = calculateFraminghamRiskFromPoints(points, sex)
      this.framinghamHeartAge = calculateHeartAge(points, sex);
    }
  }

  private _calculateQTc({ qtInterval, heartRate }: any) {
    if (hasNullValues(qtInterval, heartRate)) {
      this.qtcBazettResult = null;
      this.qtcFridericiaResult = null;
      this.qtcHodgesResult = null;
      this.qtcFraminghamResult = null;
    } else {
      const rrInterval = getRrInterval(heartRate);
      this.qtcBazettResult = qtcBazzetFormula(qtInterval, rrInterval);
      this.qtcFridericiaResult = qtcFridericiaFormula(qtInterval, rrInterval);
      this.qtcHodgesResult = qtcHodgesFormula(qtInterval, heartRate);
      this.qtcFraminghamResult = qtcFraminghamFormula(qtInterval, rrInterval);
    }
  }

  private _calculateMAP({ mapDiastolicBP, mapSystolicBP }: any) {
    if (hasNullValues(mapSystolicBP, mapDiastolicBP)) {
      this.mapResult = null;
    } else {
      this.mapResult = calculateMAP(mapDiastolicBP, mapSystolicBP)
    }
  }

  private _calculateCardiacAxis({ leadI, leadAVF }: any) {
    if (hasNullValues(leadI, leadAVF)) {
      this.cardiacAxisResult = null;
    } else {
      this.cardiacAxisResult = calculateCardiacAxis(leadI, leadAVF);
    }
  }
}
