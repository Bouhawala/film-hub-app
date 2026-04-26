import { Component, inject, OnInit, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { AuthService } from '../../core/auth/auth.service';
import { TranslateModule } from '@ngx-translate/core';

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

  protected readonly settingsForm = new FormGroup({
    email: new FormControl('', [Validators.email]),
    newPassword: new FormControl('', [Validators.minLength(8)])
  });

  protected readonly isLoading = signal(false);
  protected readonly hidePassword = signal(true);

  protected onSubmit(): void {
    if (this.settingsForm.invalid) return;

    this.isLoading.set(true);

    const { email, newPassword } = this.settingsForm.value;

    this.authService.updateUser(email!, newPassword!).subscribe({
      next: () => {
        this.isLoading.set(false);
        this.snackBar.open('Profile updated successfully!', 'Close', {
          duration: 3000,
          panelClass: 'success-snackbar'
        });
      },
      error: (err) => {
        this.isLoading.set(false);
        this.snackBar.open(err.error?.message ?? 'An unexpected error occurred', 'Close', {
          duration: 3000,
          panelClass: 'error-snackbar'
        });
      }
    });
  }
}