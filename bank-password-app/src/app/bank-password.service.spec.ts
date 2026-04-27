import { TestBed } from '@angular/core/testing';

import { BankPasswordService } from './bank-password.service';

describe('BankPasswordService', () => {
  let service: BankPasswordService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BankPasswordService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
