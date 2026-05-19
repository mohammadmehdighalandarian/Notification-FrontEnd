import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShowSingleMessageComponent } from './show-single-message.component';

describe('ShowSingleMessageComponent', () => {
  let component: ShowSingleMessageComponent;
  let fixture: ComponentFixture<ShowSingleMessageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShowSingleMessageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShowSingleMessageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
