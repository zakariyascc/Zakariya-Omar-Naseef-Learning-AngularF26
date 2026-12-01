import { Directive, input, output } from '@angular/core';

@Directive({
  selector: '[appConfirm]',
  host: {
    '(click)' : 'onClick()',
  },
})
export class Confirm {

  protected readonly defaultMessage = 'are you sure you want to delete?';

  appConfirm = input<string>( this.defaultMessage, { alias: 'appConfirm' });

  confirmed = output<void>();

  protected onClick(): void {
    const comfirmMessage = this.appConfirm() || this.defaultMessage;
    if (window.confirm(comfirmMessage)) {
      this.confirmed.emit();
    }
  }
}
