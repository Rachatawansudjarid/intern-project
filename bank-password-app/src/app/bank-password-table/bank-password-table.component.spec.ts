import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BankPasswordTableComponent } from './bank-password-table.component';

describe('BankPasswordTableComponent', () => {
  let component: BankPasswordTableComponent;
  let fixture: ComponentFixture<BankPasswordTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BankPasswordTableComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BankPasswordTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
