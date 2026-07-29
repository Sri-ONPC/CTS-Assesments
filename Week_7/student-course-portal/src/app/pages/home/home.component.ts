import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CourseCard } from '../../components/course-card/course-card';
import { CourseSummaryWidgetComponent } from '../../components/course-summary-widget/course-summary-widget.component';
import { NotificationComponent } from '../../components/notification/notification.component';
import { CourseService } from '../../services/course/course.service';
import { Course } from '../../models/course.model';
import { Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, CourseCard, CourseSummaryWidgetComponent, NotificationComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit, OnDestroy {
  portalName = 'Student Course Portal';
  isPortalActive = true;
  message = '';
  searchTerm = '';
  courses: Course[] = [];

  private destroy$ = new Subject<void>();

  constructor(public courseService: CourseService) {}

  get filteredCourses(): Course[] {
    const term = this.searchTerm.trim().toLowerCase();
    const courses = this.courses;

    if (!term) {
      return courses;
    }

    return courses.filter((course) =>
      course.name.toLowerCase().includes(term) || course.code.toLowerCase().includes(term)
    );
  }

  onEnrollClick(): void {
    this.message = 'Enrollment opened!';
  }

  ngOnInit(): void {
    this.courseService.getCourses().pipe(takeUntil(this.destroy$)).subscribe((courses) => {
      this.courses = courses;
      console.log('HomeComponent initialised — courses loaded');
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
    console.log('HomeComponent destroyed');
  }
}
