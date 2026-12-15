import { Component } from '@angular/core';
import { CountdownTimer } from './countdown-timer/countdown-timer';
import { RxjsDemo } from './rxjs-models/rxjs-models';
import { ShoppingCart } from './shopping-cart/shopping-cart';

@Component({
  imports: [CountdownTimer,RxjsDemo,ShoppingCart],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}
