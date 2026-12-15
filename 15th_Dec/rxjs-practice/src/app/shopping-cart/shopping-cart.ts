import { Component } from '@angular/core';
import { BehaviorSubject, Subscription } from 'rxjs';

interface CartSubscriber {
  id: number;
  value: number | null;
  subscription: Subscription | null;
}

@Component({
  imports: [],
  selector: 'app-shopping-cart',
  styleUrl: './shopping-cart.css',
  templateUrl: './shopping-cart.html',
})
export class ShoppingCart {
  private readonly cartCountSubject = new BehaviorSubject(0);
  readonly cartCount$ = this.cartCountSubject.asObservable();
  readonly subscribers: CartSubscriber[] = [
    { id: 1, value: null, subscription: null },
    { id: 2, value: null, subscription: null },
  ];
  output: string[] = [];

  get cartCount(): number {
    return this.cartCountSubject.value;
  }

  addProduct(): void {
    this.cartCountSubject.next(this.cartCount + 1);
  }

  removeProduct(): void {
    if (this.cartCount > 0) {
      this.cartCountSubject.next(this.cartCount - 1);
    }
  }

  toggleSubscription(subscriber: CartSubscriber): void {
    if (subscriber.subscription) {
      subscriber.subscription.unsubscribe();
      subscriber.subscription = null;
      subscriber.value = null;
      return;
    }

    subscriber.subscription = this.cartCount$.subscribe((count) => {
      subscriber.value = count;
      this.output.push(`Subscriber ${subscriber.id}: ${count}`);
    });
  }

  reset(): void {
    for (const subscriber of this.subscribers) {
      subscriber.subscription?.unsubscribe();
      subscriber.subscription = null;
      subscriber.value = null;
    }
    this.cartCountSubject.next(0);
    this.output = [];
  }

  ngOnDestroy(): void {
    for (const subscriber of this.subscribers) {
      subscriber.subscription?.unsubscribe();
    }
    this.cartCountSubject.complete();
  }
}
