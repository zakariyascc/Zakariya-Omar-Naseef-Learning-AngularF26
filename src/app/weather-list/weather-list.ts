import { Component, computed, output, signal } from '@angular/core';
import { Weather } from '../shared/models/weather';
import { WeatherListItem } from '../weather-list-item/weather-list-item';
import { inject } from '@angular/core';
import { WeatherService } from '../services/weather';
import { APP_CONFIG } from '../shared/config/app-config';
import { DecimalPipe } from '@angular/common';
import { Highlight } from '../directives/highlight';
import { MatPaginator, MatPaginatorModule, PageEvent } from '@angular/material/paginator';

@Component({
  imports: [WeatherListItem, DecimalPipe, Highlight, MatPaginator, MatPaginatorModule],
  selector: 'app-weather-list',
  styleUrl: './weather-list.scss',
  templateUrl: './weather-list.html',
})
export class WeatherList {
  private weatherService = inject(WeatherService);

  config = inject(APP_CONFIG);

  protected pageIndex = signal(0);
  protected pageSize = signal(6);


  protected weatherList = this.weatherService.weatherList;

  protected filteredWeathers = this.weatherService.filterWeather;

  protected totalWeather = computed(()=>this.weatherList().length);

  protected onPageChange(page: PageEvent):void {
    this.pageIndex.set(page.pageIndex);
    this.pageSize.set(page.pageSize);
  }


  onWeatherOpened(weather: Weather): void {
    console.warn('Opened: ', weather.description);
  }
  removeWeather(id: number): void {
    this.weatherService.removeWeather(id);
  }

  protected pagedWeather = computed(()=>{
    const start = this.pageIndex() * this.pageSize();
    const end = start + this.pageSize();
    return this.weatherList().slice(start, end);
  });

  addWeather() {
    this.weatherService.addWeather({
      id: this.weatherList.length + 1,
      city: 'Calgary',
      temperature: 19,
      condition: 'Sunny',
      humidity: 40,
      windSpeed: 14,
      hasDescription: true,
      description: 'Brisk wind with plenty of sunshine.',
    });
  }
}
