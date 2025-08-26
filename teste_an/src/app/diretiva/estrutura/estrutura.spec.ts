import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Estrutura } from './estrutura';

describe('Estrutura', () => {
  let component: Estrutura;
  let fixture: ComponentFixture<Estrutura>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Estrutura]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Estrutura);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
