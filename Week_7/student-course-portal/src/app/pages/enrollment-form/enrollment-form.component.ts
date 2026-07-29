import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { CourseService } from '../../services/course/course.service';
import { Course } from '../../models/course.model';

@Component({
  selector: 'app-enrollment-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './enrollment-form.component.html',
  styleUrl: './enrollment-form.component.css'
})
export class EnrollmentFormComponent {
  studentName = '';
  studentEmail = '';
  courseId: number | null = null;
  preferredSemester = '';
  agreeToTerms = false;
  submitted = false;
  errorMessage = '';

  constructor(private courseService: CourseService) {}

  onSubmit(form: NgForm): void {
    if (!form.valid || this.courseId === null) {
      return;
    }

    const newCourse: Course = {
      id: this.courseId,
      name: this.studentName,
      code: `ENR${this.courseId}`,
      credits: 3,
      gradeStatus: 'pending'
    };

    this.courseService.createCourse(newCourse).subscribe({
      next: () => {
        this.submitted = true;
        this.errorMessage = '';
      },
      error: () => {
        this.errorMessage = 'Failed to create course. Please try again.';
      }
    });
  }

  resetForm(form: NgForm): void {
    this.studentName = '';
    this.studentEmail = '';
    this.courseId = null;
    this.preferredSemester = '';
    this.agreeToTerms = false;
    this.submitted = false;
    this.errorMessage = '';
    form.resetForm();
  }
}
