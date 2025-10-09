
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
  IonList,
  IonNote,
  IonRow,
  IonSelect,
  IonSelectOption,
  IonTitle,
  IonToolbar
} from '@ionic/angular/standalone';
import { positiveValidator } from '../../utils/calculator.utils';
import { FormFieldComponent } from '../form-field/form-field.component';

enum UnitType {
  Mass = 'mass',
  Volume = 'volume',
}

interface Unit {
  factor: number;
  type?: UnitType;
}

type UnitDict = { [key: string]: Unit };

const WEIGHT_UNITS: UnitDict = {
  kg: { factor: 1 },
  lb: { factor: 0.453592 },
};

const DOSAGE_NUMERATOR_UNITS: UnitDict = {
  mg: { factor: 1, type: UnitType.Mass },
  mcg: { factor: 0.001, type: UnitType.Mass },
  g: { factor: 1000, type: UnitType.Mass },
  mL: { factor: 1, type: UnitType.Volume },
};

const CONCENTRATION_MASS_UNITS: UnitDict = {
  mg: { factor: 1, type: UnitType.Mass },
  mcg: { factor: 0.001, type: UnitType.Mass },
  g: { factor: 1000, type: UnitType.Mass },
};

const CONCENTRATION_VOLUME_UNITS: UnitDict = {
  mL: { factor: 1, type: UnitType.Volume },
  L: { factor: 1000, type: UnitType.Volume },
};

@Component({
  selector: 'app-dosage-calculator',
  templateUrl: './dosage-calculator.component.html',
  styleUrls: ['./dosage-calculator.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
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
    IonList,
    IonNote,
    IonRow,
    IonSelect,
    IonSelectOption,
    IonTitle,
    IonToolbar,
    FormFieldComponent,
    ReactiveFormsModule,
  ]
})
export class DosageCalculatorComponent implements OnInit {
  public weightUnitKeys = Object.keys(WEIGHT_UNITS);
  public dosageNumeratorUnitKeys = Object.keys(DOSAGE_NUMERATOR_UNITS);
  public concentrationMassUnitKeys = Object.keys(CONCENTRATION_MASS_UNITS);
  public concentrationVolumeUnitKeys = Object.keys(CONCENTRATION_VOLUME_UNITS);

  dosageForm: FormGroup = new FormGroup({
    weight: new FormControl(null, [Validators.required, positiveValidator()]),
    weightUnit: new FormControl(this.weightUnitKeys[0], [Validators.required]),
    dosage: new FormControl(null, [Validators.required, positiveValidator()]),
    dosageNumeratorUnit: new FormControl(this.dosageNumeratorUnitKeys[0], [Validators.required]),
    dosageDenominatorUnit: new FormControl(this.weightUnitKeys[0], [Validators.required]),
    concentration: new FormControl(null, [Validators.min(0)]),
    concentrationNumeratorUnit: new FormControl(this.concentrationMassUnitKeys[0], [Validators.required]),
    concentrationDenominatorUnit: new FormControl(this.concentrationVolumeUnitKeys[0], [Validators.required]),
  });

  public calculatedDoses: { [unit: string]: number | null } = {};

  constructor() { }

  ngOnInit(): void {
    this.dosageForm.valueChanges.subscribe(() => this.calculate());
    this.calculate();
  }

  get weightControl() { return this.dosageForm.get('weight') as FormControl; }
  get dosageControl() { return this.dosageForm.get('dosage') as FormControl; }
  get concentrationControl() { return this.dosageForm.get('concentration') as FormControl; }

  private getConcentrationInMgPerMl(formValue: any): number | null {
    const concentrationNumeratorInfo = CONCENTRATION_MASS_UNITS[formValue['concentrationNumeratorUnit'] as keyof typeof CONCENTRATION_MASS_UNITS];
    const concentrationDenominatorInfo = CONCENTRATION_VOLUME_UNITS[formValue['concentrationDenominatorUnit'] as keyof typeof CONCENTRATION_VOLUME_UNITS];
    const concentrationInMgPerMl = (formValue['concentration'] * concentrationNumeratorInfo.factor) / concentrationDenominatorInfo.factor;
    return concentrationInMgPerMl;
  }

  calculate() {
    this.calculatedDoses = {};

    const formValues: { [key: string]: any } = {};
    for (const key of Object.keys(this.dosageForm.controls)) {
      const control = this.dosageForm.get(key);
      formValues[key] = control?.valid ? control.value : null;
    }

    if (formValues['weight'] === null || formValues['dosage'] === null) {
      return;
    }

    const formValue = formValues;
    const weightInKg = formValue['weight'] * WEIGHT_UNITS[formValue['weightUnit'] as keyof typeof WEIGHT_UNITS].factor;
    const numeratorUnitInfo = DOSAGE_NUMERATOR_UNITS[formValue['dosageNumeratorUnit'] as keyof typeof DOSAGE_NUMERATOR_UNITS];
    const dosageDenominatorInKg = WEIGHT_UNITS[formValue['dosageDenominatorUnit'] as keyof typeof WEIGHT_UNITS].factor;
    const dosageInBaseUnitPerKg = (formValue['dosage'] * numeratorUnitInfo.factor) / dosageDenominatorInKg;
    const totalDoseInBaseUnit = weightInKg * dosageInBaseUnitPerKg;
    const concentrationInMgPerMl = this.getConcentrationInMgPerMl(formValue);

    if (numeratorUnitInfo.type === UnitType.Mass) {
      // Dosage is Mass/Weight, calculate total mass and optionally volume
      for (const unitKey in DOSAGE_NUMERATOR_UNITS) {
        const unitInfo = DOSAGE_NUMERATOR_UNITS[unitKey];
        if (unitInfo.type === UnitType.Mass) {
          this.calculatedDoses[unitKey] = totalDoseInBaseUnit / unitInfo.factor;
        }
      }
      if (concentrationInMgPerMl) {
        this.calculatedDoses['mL'] = totalDoseInBaseUnit / concentrationInMgPerMl;
      }
    } else if (numeratorUnitInfo.type === UnitType.Volume) {
      // Dosage is Volume/Weight, calculate total volume and optionally mass
      for (const unitKey in DOSAGE_NUMERATOR_UNITS) {
        const unitInfo = DOSAGE_NUMERATOR_UNITS[unitKey];
        if (unitInfo.type === UnitType.Volume) {
          this.calculatedDoses[unitKey] = totalDoseInBaseUnit / unitInfo.factor;
        }
      }
      if (concentrationInMgPerMl) {
        const totalMassInMg = totalDoseInBaseUnit * concentrationInMgPerMl;
        for (const unitKey in CONCENTRATION_MASS_UNITS) {
          const unitInfo = CONCENTRATION_MASS_UNITS[unitKey];
          this.calculatedDoses[unitKey] = totalMassInMg / unitInfo.factor;
        }
      }
    }
  }
}
