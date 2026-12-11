import { Component, input, output } from '@angular/core';
import { StudentMarks, SubjectMarks } from './student-marks';

@Component({
  selector: 'app-student-marks',
  templateUrl: './student-marks.component.html',
  styleUrl: './student-marks.component.css'
})
export class StudentMarksComponent {
  readonly marks = input.required<SubjectMarks>();
  readonly marksChange = output<SubjectMarks>();
  readonly subjects: StudentMarks[] = ['Mathematics', 'Science', 'English'];

  changeMark(subject: StudentMarks, amount: number): void {
    const currentMarks = this.marks();
    const updatedMark = Math.min(100, Math.max(0, currentMarks[subject] + amount));
    this.marksChange.emit({ ...currentMarks, [subject]: updatedMark });
  }

  resetMarks(): void {
    this.marksChange.emit({ Mathematics: 75, Science: 80, English: 85 });
  }
}
