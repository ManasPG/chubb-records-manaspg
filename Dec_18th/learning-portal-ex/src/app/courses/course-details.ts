import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { courses } from './course-data';

@Component({
  selector: 'app-course-details',
  imports: [CurrencyPipe, RouterLink],
  template: `
    @if (course(); as selectedCourse) {
      <h2>Course Details</h2>
      <h3>{{ selectedCourse.name }}</h3>
      <p>ID: {{ selectedCourse.id }}</p>
      <p>Category: {{ selectedCourse.category }}</p>
      <p>Duration: {{ selectedCourse.duration }} hours</p>
      <p>Fee: {{ selectedCourse.fee | currency: 'INR' : 'symbol' : '1.0-0' }}</p>
    } @else {
      <h2>Course not found</h2>
      <p>The requested course does not exist.</p>
    }
    <a routerLink="/courses" queryParamsHandling="preserve">Back to courses</a>
  `,
})
export class CourseDetails {
  private readonly route = inject(ActivatedRoute);
  private readonly params = toSignal(this.route.paramMap, {
    initialValue: this.route.snapshot.paramMap,
  });
  readonly course = computed(() =>
    courses.find((course) => String(course.id) === this.params().get('id')),
  );
}
