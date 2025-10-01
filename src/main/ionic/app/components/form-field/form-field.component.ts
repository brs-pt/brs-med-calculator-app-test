import {
  Component,
  Input
} from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormControl,
  ReactiveFormsModule
} from '@angular/forms';
import {
  IonItem,
  IonLabel,
  IonInput,
  IonNote
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-form-field',
  templateUrl: './form-field.component.html',
  standalone: true,
  imports: [
    CommonModule,
    IonItem,
    IonLabel,
    IonInput,
    IonNote,
    ReactiveFormsModule,
  ]
})
export class FormFieldComponent {
  @Input() control!: FormControl;
  @Input() label!: string;
  @Input() type: string = 'text';
  @Input() errorMessages: { [key: string]: string } = {};

  objectKeys = Object.keys;

  constructor() { }

  isInvalid(): boolean {
    return this.control.invalid && (this.control.dirty || this.control.touched);
  }
}
