import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { AuthService } from '../../core/auth/auth.service';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { passwordMatchValidator } from '../../shared/validators/password-match.validator';
import { Router } from '@angular/router';

@Component({
  selector: 'app-settings',
  imports: [
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatSnackBarModule,
    TranslateModule
  ],
  templateUrl: './settings.html',
  styleUrl: './settings.scss'
})
export class Settings {

  private readonly authService = inject(AuthService);
  private readonly snackBar = inject(MatSnackBar);
  private readonly translate = inject(TranslateService);
  private readonly router = inject(Router);

  protected readonly isLoading = signal(false);
  protected readonly hidePassword = signal(true);
  protected readonly hideConfirmPassword = signal(true);

  protected readonly settingsForm = new FormGroup({
    email: new FormControl('', [Validators.email]),
    newPassword: new FormControl('', [Validators.minLength(8)]),
    confirmPassword: new FormControl('')
  }, { validators: passwordMatchValidator });

  protected onSubmit(): void {
    this.settingsForm.markAllAsTouched();
    if (this.settingsForm.invalid) return;

    this.isLoading.set(true);
    const { email, newPassword } = this.settingsForm.value;

    this.authService.updateUser(email!, newPassword!).subscribe({
      next: () => {
        this.isLoading.set(false);
        this.snackBar.open(
          this.translate.instant('SETTINGS.SUCCESS'),
          this.translate.instant('COMMON.CLOSE'),
          { duration: 3000, panelClass: 'success-snackbar' }
        );
        this.router.navigate(['/films']);
      },
      error: (err) => {
        this.isLoading.set(false);
        this.snackBar.open(
          err.error?.message ?? this.translate.instant('AUTH.UNEXPECTED_ERROR'),
          this.translate.instant('COMMON.CLOSE'),
          { duration: 3000, panelClass: 'error-snackbar' }
        );
      }
    });
  }
}