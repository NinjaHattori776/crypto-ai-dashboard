import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AIAppComponent } from './ai-app.component';

describe('AIAppComponent', () => {
  let component: AIAppComponent;
  let fixture: ComponentFixture<AIAppComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AIAppComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AIAppComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
