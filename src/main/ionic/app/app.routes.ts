import { Routes } from '@angular/router';
import { HomeMenuComponent } from './components/home-menu/home-menu.component';
import { FitnessCalculatorComponent } from './components/fitness-calculator/fitness-calculator.component';
import { PregnancyCalculatorComponent } from './components/pregnancy-calculator/pregnancy-calculator.component';
import { DosageCalculatorComponent } from './components/dosage-calculator/dosage-calculator.component';

export const routes: Routes = [
  {
    path: '',
    component: HomeMenuComponent,
  },
  {
    path: 'fitness-calculator',
    component: FitnessCalculatorComponent,
  },
  {
    path: 'pregnancy-calculator',
    component: PregnancyCalculatorComponent,
  },
  {
    path: 'dosage-calculator',
    component: DosageCalculatorComponent,
  },
];
