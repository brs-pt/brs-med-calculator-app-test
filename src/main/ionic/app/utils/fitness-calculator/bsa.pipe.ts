import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'bsa',
  standalone: true,
})
export class BsaPipe implements PipeTransform {
  transform(value: number | null, isImperial: boolean): number | null {
    if (value === null) {
      return null;
    }
    return isImperial ? value * 10.7639104 : value;
  }
}
