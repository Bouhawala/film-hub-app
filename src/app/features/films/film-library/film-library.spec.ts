import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FilmLibrary } from './film-library';

describe('FilmLibrary', () => {
  let component: FilmLibrary;
  let fixture: ComponentFixture<FilmLibrary>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FilmLibrary],
    }).compileComponents();

    fixture = TestBed.createComponent(FilmLibrary);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
