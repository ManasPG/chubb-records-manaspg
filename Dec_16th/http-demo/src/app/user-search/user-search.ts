// // import { Component, inject, signal, OnDestroy } from '@angular/core';

// // import { Subject, switchMap, Subscription, catchError, of } from 'rxjs';

// // import { UserService, User } from '../user-service';

// // @Component({
// //   selector: 'app-user-search',
// //   imports: [],
// //   templateUrl: './user-search.html',
// //   styleUrl: './user-search.css',
// // })
// // export class UserSearch implements OnDestroy {
// //   userService = inject(UserService);

// //   searchSubject = new Subject<number>();

// //   user = signal<User | null>(null);

// //   subscription: Subscription;

// //   constructor() {
// //     this.subscription = this.searchSubject
// //       .pipe(switchMap((id) => this.userService.getUserById(id).pipe(catchError(() => of(null)))))
// //       .subscribe((data) => {
// //         this.user.set(data);

// //         console.log('Received:', data);
// //       });
// //   }

// //   searchUser(id: number) {
// //     console.log('Searching for:', id);

// //     this.user.set(null);

// //     this.searchSubject.next(id);
// //   }

// //   ngOnDestroy() {
// //     this.subscription.unsubscribe();
// //   }
// // }

// import {
//   Component, inject, signal, OnDestroy
// } from '@angular/core';

// import {
//   Subject, mergeMap, Subscription, catchError, EMPTY
// } from 'rxjs';

// import { UserService, User } from '../user-service';

// @Component({
//   selector: 'app-user-search',
//   imports: [],
//   templateUrl: './user-search.html',
//   styleUrl: './user-search.css'
// })
// export class UserSearch implements OnDestroy {

//   userService = inject(UserService);

//   searchSubject = new Subject<number>();

//   users = signal<User[]>([]);

//   subscription: Subscription;

//   constructor() {

//     this.subscription = this.searchSubject.pipe(

//       mergeMap(id =>
//         this.userService.getUserById(id).pipe(
//           catchError(err => {
//             console.log('API Error:', err);
//             return EMPTY;
//           })
//         )
//       )

//     ).subscribe(data => {

//       this.users.update(oldUsers => [
//         ...oldUsers,
//         data 
//       ]);

//       console.log('Received:', data);

//     });

//   }

//   searchUser(id: number) {

//     console.log('Requesting User:', id);

//     this.searchSubject.next(id);

//   }

//   ngOnDestroy() {

//     this.subscription.unsubscribe();

//   }

// }

import {
  Component, inject, signal, OnDestroy
} from '@angular/core';

import {
  Subject,
  debounceTime,
  switchMap,
  Subscription,
  catchError,
  of
} from 'rxjs';

import { UserService, User } from '../user-service';

@Component({
  selector: 'app-user-search',
  imports: [],
  templateUrl: './user-search.html',
  styleUrl: './user-search.css'
})
export class UserSearch implements OnDestroy {

  userService = inject(UserService);

  searchSubject = new Subject<string>();

  user = signal<User | null>(null);

  subscription: Subscription;

  constructor() {

    this.subscription = this.searchSubject.pipe(

      debounceTime(1000), // dont call the api until the user stops typing for 1 second

      switchMap(value => {

        console.log('Searching for:', value);

        if (value.trim() === '') {
          return of(null);
        }

        return this.userService.getUserById(
          Number(value)
        ).pipe(
          catchError(() => of(null))
        );

      })

    ).subscribe(data => {

      this.user.set(data);

      console.log('Received:', data);

    });

  }

  searchUser(value: string) {

    console.log('Typed:', value);

    this.searchSubject.next(value);

  }

  ngOnDestroy() {

    this.subscription.unsubscribe();

  }

}