import { Directive, inject, input, output } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialog } from '../confirm-dialog/confirm-dialog';
import { MatSnackBar } from '@angular/material/snack-bar';

@Directive({
  selector: '[appConfirm]',
  host: {
    '(click)' : 'onClick()',
  },
})
export class Confirm {
  private dialog = inject(MatDialog);

  protected readonly defaultMessage = 'are you sure you want to delete?';

  appConfirm = input<string>( this.defaultMessage, { alias: 'appConfirm' });

  confirmed = output<void>();

  protected onClick(): void {
    const comfirmMessage = this.appConfirm() || this.defaultMessage;
    this.dialog.open(ConfirmDialog, {
      data: comfirmMessage,
      width: '30%',
    }).afterClosed().subscribe((result: boolean | undefined) => {
      if(result === true){
        this.confirmed.emit();
      }
    });
  }

}
