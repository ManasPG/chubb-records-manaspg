import { AsyncPipe } from '@angular/common';
import { Component, signal, WritableSignal } from '@angular/core';
import { BehaviorSubject, Subscription } from 'rxjs';

interface ScoreSubscriber {
  id: number;
  score: WritableSignal<number | null>;
  subscription?: Subscription;
}

@Component({
  selector: 'app-cricket-score',
  imports: [AsyncPipe],
  templateUrl: './cricket-score.html',
  styleUrl: './cricket-score.css',
})
export class CricketScore {
  private readonly scoreSubject = new BehaviorSubject<number>(0);
  readonly score$ = this.scoreSubject.asObservable();
  readonly subscribers: ScoreSubscriber[] = [
    { id: 1, score: signal<number | null>(null) },
    { id: 2, score: signal<number | null>(null) },
  ];

  addRuns(runs: number): void {
    this.scoreSubject.next(this.scoreSubject.value + runs);
  }

  resetScore(): void {
    this.scoreSubject.next(0);
  }

  subscribe(subscriber: ScoreSubscriber): void {
    if (!subscriber.subscription) {
      subscriber.subscription = this.score$.subscribe((score) => subscriber.score.set(score));
    }
  }

  ngOnDestroy(): void {
    for (const subscriber of this.subscribers) {
      subscriber.subscription?.unsubscribe();
    }
    this.scoreSubject.complete();
  }
}
