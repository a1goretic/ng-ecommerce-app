import { Component } from '@angular/core';
import { MatToolbar } from '@angular/material/toolbar';
import { HeaderActions } from '../header-actions/header-actions';

@Component({
  selector: 'app-header',
  imports: [MatToolbar, HeaderActions],
  template: `
    <mat-toolbar class="w-full elevated py-2" style="position: relative; z-index: 10;">
      <div class="max-w-500 mx-auto w-full flex items-center justify-between">
        <span>Modern Store</span>
        <app-header-actions />
      </div>
    </mat-toolbar>
  `,
})
export class Header {}
