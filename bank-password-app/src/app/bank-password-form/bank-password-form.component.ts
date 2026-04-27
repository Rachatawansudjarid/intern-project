import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { BankPasswordService } from '../bank-password.service';
import { BankPassword } from '../models/bank-password.model';

@Component({
  selector: 'app-bank-password-form',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './bank-password-form.component.html',
  styleUrl: './bank-password-form.component.scss'
})
export class BankPasswordFormComponent implements OnInit {
  form!: FormGroup;
  bankCodes: string[] = [];
  @Output() formSubmitted = new EventEmitter<BankPassword>();

  constructor(
    private fb: FormBuilder,
    private bankPasswordService: BankPasswordService
  ) {}

  ngOnInit(): void {
    this.initializeForm();
    this.bankCodes = this.bankPasswordService.getBankCodes();
  }

  private initializeForm(): void {
    this.form = this.fb.group({
      bankCode: ['', Validators.required],
      username: ['', Validators.required],
      password1: ['', Validators.required],
      password2: [''],
      createdDate: [''],
      expiryDate: ['', Validators.required],
      nextExpiryDate: ['']
    });
  }

  onSubmit(): void {
    if (this.form.valid) {
      const newPassword: BankPassword = {
        ...this.form.value,
        createdDate: new Date().toLocaleString()
      };
      this.bankPasswordService.addBankPassword(newPassword);
      this.formSubmitted.emit(newPassword);
      this.form.reset();
    }
  }

  onReset(): void {
    this.form.reset();
  }
}
