import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreditReviewComponent } from './credit-review';

describe('CreditReview', () => {
  let component: CreditReviewComponent;
  let fixture: ComponentFixture<CreditReviewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CreditReviewComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreditReviewComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
