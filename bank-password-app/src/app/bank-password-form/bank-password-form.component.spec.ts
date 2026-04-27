import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BankPasswordFormComponent } from './bank-password-form.component';

describe('BankPasswordFormComponent', () => {
  let component: BankPasswordFormComponent;
  let fixture: ComponentFixture<BankPasswordFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BankPasswordFormComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BankPasswordFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
