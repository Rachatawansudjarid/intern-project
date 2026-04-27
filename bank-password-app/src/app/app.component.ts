import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BankPasswordFormComponent } from './bank-password-form/bank-password-form.component';
import { BankPasswordTableComponent } from './bank-password-table/bank-password-table.component';
import { BankPassword } from './models/bank-password.model';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, BankPasswordFormComponent, BankPasswordTableComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'Bank Password Management';
  refreshTableTrigger: BankPassword | null = null;

  onFormSubmitted(password: BankPassword): void {
    this.refreshTableTrigger = password;
  }
}
