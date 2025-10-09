import { Routes } from '@angular/router';
import { HomeMenuComponent } from './components/home-menu/home-menu.component';
import { FitnessCalculatorComponent } from './components/fitness-calculator/fitness-calculator.component';
import { PregnancyCalculatorComponent } from './components/pregnancy-calculator/pregnancy-calculator.component';
import { DosageCalculatorComponent } from './components/dosage-calculator/dosage-calculator.component';
import { CardiacCalculatorComponent } from './components/cardiac-calculator/cardiac-calculator.component';
import { CopdCalculatorComponent } from './components/copd-calculator/copd-calculator.component';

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
  {
    path: 'cardiac-calculator',
    component: CardiacCalculatorComponent,
  },
  {
    path: 'copd-calculator',
    component: CopdCalculatorComponent,
  },
];
