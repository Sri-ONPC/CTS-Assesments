import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { CourseService } from '../../services/course/course.service';
import { Course } from '../../models/course.model';

@Component({
  selector: 'app-course-summary-widget',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './course-summary-widget.component.html',
  styleUrl: './course-summary-widget.component.css'
})
export class CourseSummaryWidgetComponent {
  constructor(private courseService: CourseService) {}

  get totalCourses(): number {
    return this.courseService.currentCourses.length;
  }

  addSampleCourse(): void {
    const sampleCourse: Course = {
      id: Date.now(),
      name: 'AI Foundations',
      code: 'AI900',
      credits: 3,
      gradeStatus: 'pending'
    };

    this.courseService.createCourse(sampleCourse).subscribe();
  }
}
