import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreditCreate } from './credit-create';

describe('CreditCreate', () => {
  let component: CreditCreate;
  let fixture: ComponentFixture<CreditCreate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CreditCreate]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreditCreate);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
