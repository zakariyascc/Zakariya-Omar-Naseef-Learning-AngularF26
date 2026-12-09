import { Component, inject, input, output, signal } from '@angular/core';
import { Weather } from '../shared/models/weather';
import { DecimalPipe, NgOptimizedImage, SlicePipe, TitleCasePipe, UpperCasePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ConditionPipe } from '../pipes/condition-pipe';
import { WindSpeedPipe } from '../pipes/wind-speed-pipe';
import { Confirm } from '../directives/confirm';
import {MatIconModule } from '@angular/material/icon';
import {
  MatCard,
  MatCardActions,
  MatCardContent,
  MatCardFooter,
  MatCardHeader,
  MatCardModule,
  MatCardSubtitle,
  MatCardTitle,
} from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import {
  MatAccordion,
  MatExpansionModule,
  MatExpansionPanel,
  MatExpansionPanelDescription,
  MatExpansionPanelHeader,
  MatExpansionPanelTitle,
} from '@angular/material/expansion';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  imports: [
    NgOptimizedImage,
    RouterLink,
    TitleCasePipe,
    DecimalPipe,
    SlicePipe,
    ConditionPipe,
    WindSpeedPipe,
    UpperCasePipe,
    Confirm,
    MatCard,
    MatCardHeader,
    MatCardContent,
    MatCardFooter,
    MatButtonModule,
    MatDividerModule,
    MatIconModule,
    MatCardTitle,
    MatCardSubtitle,
    MatCardActions,
    MatCardModule,
    MatAccordion,
    MatExpansionPanel,
    MatExpansionPanelHeader,
    MatExpansionPanelTitle,
    MatExpansionPanelDescription,
    MatExpansionModule,
  ],
  selector: 'app-weather-list-item',
  styleUrl: './weather-list-item.scss',
  templateUrl: './weather-list-item.html',
})
export class WeatherListItem {
  weatherList = input.required<Weather>();

  private snackBar = inject(MatSnackBar);

  expanded = false;

  opened = output<Weather>();

  toggle(): void {
    this.expanded = !this.expanded;
    this.opened.emit(this.weatherList());
  }
  protected readonly Math = Math;

  sunnyDayImage = 'images/sun.png';
  cloudyDayImage = 'images/cloudy.png';
  rainyDayImage = 'images/rainy-day.png';

  removeWeather = output<number>();

  readonly panelOpenState = signal(false);
  remove(): void {
    this.removeWeather.emit(this.weatherList().id);
    this.show("Item removed");
  }

  protected show(message: string, duration = 3000): void {
    this.snackBar.open(message, 'Close', {
      duration,
    });
  }
}
