import { Component, inject, viewChild } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { GuardService } from './services/guard';
import { LoadingService } from './services/loading-service';
import { ErrorService } from './services/error-service';
import { Highlight } from './directives/highlight';
import { MatProgressSpinner, MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSidenav, MatSidenavContainer } from '@angular/material/sidenav';
import { MatListItem, MatNavList } from '@angular/material/list';
import { MatToolbar } from '@angular/material/toolbar';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { map } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  imports: [
    RouterOutlet,
    RouterLink,
    Highlight,
    MatProgressSpinner,
    MatProgressSpinnerModule,
    MatSidenavContainer,
    MatSidenav,
    MatNavList,
    MatListItem,
    MatToolbar,
    MatIconButton,
    MatIcon,
  ],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected title: string = 'Weather App';
  protected guardService = inject(GuardService);
  private breakpointObserver = inject(BreakpointObserver);
  private sidenav = viewChild<MatSidenav>('sidenav');

  protected toggleGuard(): void {
    this.guardService.toggleGuard();
  }

  protected loadingService = inject(LoadingService);
  protected errorService = inject(ErrorService);

  protected isHandset = toSignal(
    this.breakpointObserver.observe(Breakpoints.Handset)
      .pipe(map((value) => value.matches)),
    { initialValue: false }
  );
  protected openSidebar(): void {
    this.sidenav()?.open();
  }

  protected closeSidebar(): void {
    this.sidenav()?.close();
  }
}
