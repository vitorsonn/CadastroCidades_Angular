import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CidadeComp } from './cidade-comp';

describe('CidadeComp', () => {
  let component: CidadeComp;
  let fixture: ComponentFixture<CidadeComp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CidadeComp]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CidadeComp);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
