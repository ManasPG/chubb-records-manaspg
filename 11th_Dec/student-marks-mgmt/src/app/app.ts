import { Component, computed, signal } from '@angular/core';
import { StudentMarks, SubjectMarks } from './student-marks/student-marks';
import { StudentMarksComponent } from './student-marks/student-marks.component';

@Component({
  selector: 'app-root',
  imports: [StudentMarksComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  readonly studentName = 'Manas PG';
  readonly marks = signal<SubjectMarks>({
    Mathematics: 75,
    Science: 80,
    English: 85
  });
  readonly totalMarks = computed(() =>
    Object.values(this.marks()).reduce((total, mark) => total + mark, 0)
  );
  readonly percentage = computed(() => (this.totalMarks() / 300) * 100);
  readonly result = computed(() => (this.percentage() >= 40 ? 'PASS' : 'FAIL'));

  updateMarks(marks: SubjectMarks): void {
    this.marks.set(marks);
  }
}
