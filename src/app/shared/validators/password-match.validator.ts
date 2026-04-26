import { AbstractControl } from '@angular/forms';

export function passwordMatchValidator(form: AbstractControl) {
  const password = form.get('password')?.value ?? form.get('newPassword')?.value;
  const confirm = form.get('confirmPassword');

  if (!password && !confirm?.value) return null;

  if (password !== confirm?.value) {
    confirm?.setErrors({ passwordMismatch: true });
    return { passwordMismatch: true };
  } else {
    confirm?.setErrors(null);
    return null;
  }
}