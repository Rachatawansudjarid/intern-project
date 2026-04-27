import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BankPassword } from '../models/bank-password.model';

@Component({
  selector: 'app-bank-password-table',
  imports: [CommonModule],
  templateUrl: './bank-password-table.component.html',
  styleUrl: './bank-password-table.component.scss'
})
export class BankPasswordTableComponent implements OnInit {
  bankPasswords: BankPassword[] = [];

  ngOnInit(): void {
    this.loadMockData();
  }

  private loadMockData(): void {
    this.bankPasswords = [
      {
        id: 1,
        bankCode: 'BAY',
        username: 'user_bay',
        password1: 'pass123',
        password2: 'pass456',
        createdDate: '2025/12/20 15:01:01',
        expiryDate: '2025/02/30',
        nextExpiryDate: '2026/02/30'
      },
      {
        id: 2,
        bankCode: 'BBL',
        username: 'user_bbl',
        password1: 'pass123',
        password2: 'pass456',
        createdDate: '2025/12/20 15:01:01',
        expiryDate: '2025/02/30',
        nextExpiryDate: '2026/02/30'
      },
      {
        id: 3,
        bankCode: 'KBANK',
        username: 'user_kbank',
        password1: 'pass123',
        password2: 'pass456',
        createdDate: '2025/12/20 15:01:01',
        expiryDate: '2025/02/30',
        nextExpiryDate: '2026/02/30'
      },
      {
        id: 4,
        bankCode: 'SCB',
        username: 'user_scb',
        password1: 'pass123',
        password2: 'pass456',
        createdDate: '2025/12/20 15:01:01',
        expiryDate: '2025/02/30',
        nextExpiryDate: '2026/02/30'
      },
      {
        id: 5,
        bankCode: 'SCB 607',
        username: 'user_scb607',
        password1: 'pass123',
        password2: 'pass456',
        createdDate: '2025/12/20 15:01:01',
        expiryDate: '2025/02/30',
        nextExpiryDate: '2026/02/30'
      },
      {
        id: 6,
        bankCode: 'SCB 779',
        username: 'user_scb779',
        password1: 'pass123',
        password2: 'pass456',
        createdDate: '2025/12/20 15:01:01',
        expiryDate: '2025/02/30',
        nextExpiryDate: '2026/02/30'
      },
      {
        id: 7,
        bankCode: 'KXP',
        username: 'user_kxp',
        password1: 'pass123',
        password2: 'pass456',
        createdDate: '2025/12/20 15:01:01',
        expiryDate: '2025/02/30',
        nextExpiryDate: '2026/02/30'
      },
      {
        id: 8,
        bankCode: 'TTB',
        username: 'user_ttb',
        password1: 'pass123',
        password2: 'pass456',
        createdDate: '2025/12/20 15:01:01',
        expiryDate: '2025/02/30',
        nextExpiryDate: '2026/02/30'
      },
      {
        id: 9,
        bankCode: 'KTB',
        username: 'user_ktb',
        password1: 'pass123',
        password2: 'pass456',
        createdDate: '2025/12/20 15:01:01',
        expiryDate: '2025/02/30',
        nextExpiryDate: '2026/02/30'
      },
      {
        id: 10,
        bankCode: 'UOB',
        username: 'user_uob',
        password1: 'pass123',
        password2: 'pass456',
        createdDate: '2025/12/20 15:01:01',
        expiryDate: '2025/02/30',
        nextExpiryDate: '2026/02/30'
      }
    ];
  }
}
