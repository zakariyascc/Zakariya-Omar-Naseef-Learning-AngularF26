import { Component, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { GuardService } from './services/guard';
import { LoadingService } from './services/loading-service';
import { ErrorService } from './services/error-service';
import { Highlight } from './directives/highlight';

@Component({
  imports: [RouterOutlet, RouterLink, Highlight],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected title: string = 'Weather App';
  protected guardService = inject(GuardService);

  protected toggleGuard(): void {
    this.guardService.toggleGuard();
  }

  protected loadingService = inject(LoadingService);
  protected errorService = inject(ErrorService);
}
