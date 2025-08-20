import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';
export function uppercaseAlnum(max = 10): ValidatorFn {
  const re = new RegExp(`^[A-Z0-9]{1,${max}}$`);
  return (c: AbstractControl): ValidationErrors | null => {
    const v: string = (c.value || '').toString().toUpperCase();
    return re.test(v) ? null : { uppercaseAlnum: true };
  };
}
