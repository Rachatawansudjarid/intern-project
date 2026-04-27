import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { BankPassword, BankPasswordResponse } from './models/bank-password.model';

@Injectable({
  providedIn: 'root'
})
export class BankPasswordService {
  private mockData: BankPassword[] = [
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

  private bankPasswordsSubject = new BehaviorSubject<BankPassword[]>(this.mockData);
  private bankCodes = ['SCB 605', 'BAY', 'BBL', 'KBANK', 'SCB', 'SCB 607', 'SCB 779', 'KXP', 'TTB', 'KTB', 'UOB'];

  constructor() { }

  getBankPasswords(page: number = 1, pageSize: number = 10): Observable<BankPasswordResponse> {
    return new Observable(observer => {
      const startIndex = (page - 1) * pageSize;
      const endIndex = startIndex + pageSize;
      const paginatedData = this.mockData.slice(startIndex, endIndex);

      observer.next({
        data: paginatedData,
        total: this.mockData.length,
        page,
        pageSize
      });
      observer.complete();
    });
  }

  addBankPassword(password: BankPassword): void {
    password.id = Math.max(...this.mockData.map(p => p.id || 0)) + 1;
    this.mockData.push(password);
    this.bankPasswordsSubject.next(this.mockData);
  }

  getBankCodes(): string[] {
    return this.bankCodes;
  }
}
