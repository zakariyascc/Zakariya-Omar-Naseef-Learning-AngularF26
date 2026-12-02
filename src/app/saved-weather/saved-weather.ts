import { Component, computed, inject } from '@angular/core';
import { SaveService } from '../services/save';
import { WeatherService } from '../services/weather';
import { Weather } from '../shared/models/weather';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-saved-weather',
  styleUrl: './saved-weather.scss',
  templateUrl: './saved-weather.html',
})
export class SavedWeather {
  private saveService = inject(SaveService);
  private weatherService = inject(WeatherService);

  savedItems = computed(() => {
    const allWeather = this.weatherService.weatherList();
    const saveIds = this.saveService.saveIds();

    return saveIds
      .map((id) => allWeather.find((item: Weather) => item.id === id))
      .filter((item): item is Weather => item !== undefined);
  });
}
