import { Directive, input, signal } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  host: {
    '(mouseenter)' : 'onMouseEnter()',
    '(mouseleave)' : 'onMouseLeave()',
    '[style.backgroundColor]' : 'isHovered() ? appHighlight() || defaultColour : null',
    '[class.app-highlight]' : 'isHovered()',
  },
})
export class Highlight {
  protected readonly defaultColour = '#89b031';

  appHighlight = input<string>(this.defaultColour);

  protected readonly isHovered = signal(false);

  protected onMouseEnter(): void {
    this.isHovered.set(true);
  }

  protected onMouseLeave(): void {
    this.isHovered.set(false);
  }
}
