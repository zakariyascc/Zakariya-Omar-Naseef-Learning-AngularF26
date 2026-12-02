import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SavedWeather } from './saved-weather';

describe('SavedWeather', () => {
  let component: SavedWeather;
  let fixture: ComponentFixture<SavedWeather>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SavedWeather],
    }).compileComponents();

    fixture = TestBed.createComponent(SavedWeather);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
