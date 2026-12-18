import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { categories, courses } from './course-data';

@Component({
  selector: 'app-course-list',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './course-list.html',
})
export class CourseList {
  private readonly route = inject(ActivatedRoute);
  private readonly queryParams = toSignal(this.route.queryParamMap, {
    initialValue: this.route.snapshot.queryParamMap,
  });

  readonly categories = categories;
  readonly selectedCategory = computed(() => this.queryParams().get('category') || 'All');
  readonly filteredCourses = computed(() =>
    this.selectedCategory() === 'All'
      ? courses
      : courses.filter((course) => course.category === this.selectedCategory()),
  );
}
