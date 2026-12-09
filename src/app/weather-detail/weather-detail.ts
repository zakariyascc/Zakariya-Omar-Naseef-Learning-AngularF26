import { Component, computed, inject, input, OnDestroy, OnInit } from '@angular/core';
import { WeatherService } from '../services/weather';
import { SaveService } from '../services/save';
import { MatSlideToggle, MatSlideToggleModule } from '@angular/material/slide-toggle';

@Component({
  imports: [MatSlideToggle, MatSlideToggleModule],
  selector: 'app-weather-detail',
  styleUrl: './weather-detail.scss',
  templateUrl: './weather-detail.html',
})
export class WeatherDetail implements OnInit, OnDestroy {
  private openingTime = 0;
  private weatherName = 'unknown';

  private savedService = inject(SaveService);
  protected weatherService = inject(WeatherService);

  id = input.required<string>();

  protected selectedWeather = computed(() => this.weatherService.getWeatherById(this.weatherId()));

  weatherId = computed(() => Number(this.id()));

  isSaved = computed(() => this.savedService.isSaved(this.weatherId()));

  buttonLabel = computed(() => (this.isSaved() ? 'Save' : 'Unsave'));

  /**
   * constructor() {
   *     console.log(this.id());
   *   }
   */

  onToggleSave(): void {
    this.savedService.toggle(this.weatherId());
  }
  ngOnInit(): void {
    const weatherId = Number(this.id());
    const weather = this.weatherService.getWeatherById(weatherId);
    this.weatherName = weather?.city ?? 'unknown';
    this.openingTime = Date.now();
    console.log(`[lifecycle] opened: ${this.openingTime} Name: ${this.weatherName}`);
  }
  ngOnDestroy(): void {
    const spentOnThePage = Math.round(Date.now() - this.openingTime) / 1000;
    console.log(`[lifecycle] closed: ${this.weatherName} after ${spentOnThePage} seconds`);
  }
}
