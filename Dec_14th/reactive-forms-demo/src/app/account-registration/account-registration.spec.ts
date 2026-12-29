import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AccountRegistration } from './account-registration';

describe('AccountRegistration', () => {
  let component: AccountRegistration;
  let fixture: ComponentFixture<AccountRegistration>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AccountRegistration],
    }).compileComponents();

    fixture = TestBed.createComponent(AccountRegistration);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
