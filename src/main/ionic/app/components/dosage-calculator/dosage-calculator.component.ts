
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
import {
  getFormValues,
  hasNullValues
} from '../../utils/common/form-values.utils';
import { positiveValidator } from '../../utils/common/validators.utils';
import {
  CONCENTRATION_MASS_UNITS,
  CONCENTRATION_VOLUME_UNITS,
  DOSAGE_NUMERATOR_UNITS,
  WEIGHT_UNITS,
} from '../../utils/dosage-calculator/dosage-calculator.data';
import { calculateDoses } from '../../utils/dosage-calculator/dosage-calculator.utils';
import { FormFieldComponent } from '../form-field/form-field.component';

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

  dosageForm: FormGroup = new FormGroup(
    {
      weight: new FormControl(null, [Validators.required, positiveValidator()]),
      weightUnit: new FormControl(this.weightUnitKeys[0], [Validators.required]),
      dosage: new FormControl(null, [Validators.required, positiveValidator()]),
      dosageNumeratorUnit: new FormControl(this.dosageNumeratorUnitKeys[0], [Validators.required]),
      dosageDenominatorUnit: new FormControl(this.weightUnitKeys[0], [Validators.required]),
      concentration: new FormControl(null, [Validators.min(0)]),
      concentrationNumeratorUnit: new FormControl(this.concentrationMassUnitKeys[0], [Validators.required]),
      concentrationDenominatorUnit: new FormControl(this.concentrationVolumeUnitKeys[0], [Validators.required]),
    }
  );

  public calculatedDoses: { [unit: string]: number | null } = {};

  constructor() { }

  ngOnInit(): void {
    this.dosageForm.valueChanges.subscribe(() => this.calculateDosage());
    this.calculateDosage();
  }

  get weightControl() { return this.dosageForm.get('weight') as FormControl; }
  get dosageControl() { return this.dosageForm.get('dosage') as FormControl; }
  get concentrationControl() { return this.dosageForm.get('concentration') as FormControl; }

  calculateDosage() {
    this._calculateDosage(getFormValues(this.dosageForm))
  }

  _calculateDosage(
    {
      weight,
      weightUnit,
      dosage,
      dosageNumeratorUnit,
      dosageDenominatorUnit,
      concentration,
      concentrationNumeratorUnit,
      concentrationDenominatorUnit
    }: any
  ) {
    if (hasNullValues(weight, dosage)) {
      this.calculatedDoses = {};
    } else {
      this.calculatedDoses = calculateDoses(
        weight,
        weightUnit,
        dosage,
        dosageNumeratorUnit,
        dosageDenominatorUnit,
        concentration,
        concentrationNumeratorUnit,
        concentrationDenominatorUnit
      );
    }
  }
}
