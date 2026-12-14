import { Component } from '@angular/core';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-rxjs-demo',
  imports: [],
  templateUrl: './rxjs-demo.html',
  styleUrl: './rxjs-demo.css'
})
export class RxjsDemo {
startObservable() {

  console.log('Step 1: Creating Observable');

  let observable = new Observable<number>(subscriber => {

    console.log('Step 3: Observable started');

    subscriber.next(10);
    subscriber.next(20);
    subscriber.next(30);
    subscriber.next(40);
    
    subscriber.complete();

  });

  console.log('Step 2: Subscribing');

  observable.subscribe(value => {
    console.log('Received:', value);
  });

  console.log('Step 4: Finished');

}
}

//observable is lazy meaning it doesn't start emitting values until there is a subscriber
//In this example, 'Step 3: Observable started' will only be logged when the subscription occurs
//and not when the observable is created. This demonstrates the lazy nature of observables.