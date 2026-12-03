import { Component } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'directives_practice_1';

  constructor(private snackBar: MatSnackBar) {}

  submitCreditCard(event: Event): void {
    event.preventDefault();
    this.snackBar.open('Number submitted successfully !!!', 'Close', {
      duration: 3000
    });
  }
}
