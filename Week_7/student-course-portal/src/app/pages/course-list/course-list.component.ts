import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Subject, switchMap, takeUntil, tap } from 'rxjs';
import { Store } from '@ngrx/store';
import { CourseCard } from '../../components/course-card/course-card';
import { EnrollmentService } from '../../services/enrollment/enrollment.service';
import { Course } from '../../models/course.model';
import { Student } from '../../models/student.model';
import { loadCourses } from '../../store/course/course.actions';
import {
  selectAllCourses,
  selectCoursesError,
  selectCoursesLoading
} from '../../store/course/course.selectors';
import { AppState } from '../../store/app.state';

@Component({
  selector: 'app-course-list',
  standalone: true,
  imports: [CommonModule, FormsModule, CourseCard],
  templateUrl: './course-list.component.html',
  styleUrl: './course-list.component.css'
})
export class CourseListComponent implements OnInit, OnDestroy {
  isLoading = true;
  courses: Course[] = [];
  searchTerm = '';
  errorMessage = '';

  selectedCourseId: number | null = null;
  selectedCourseStudents: Student[] = [];
  enrollmentMessage = '';

  private selectedCourseId$ = new Subject<number>();
  private destroy$ = new Subject<void>();

  constructor(
    private store: Store<AppState>,
    public enrollmentService: EnrollmentService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.route.queryParamMap.pipe(takeUntil(this.destroy$)).subscribe((params) => {
      this.searchTerm = params.get('search') ?? '';
    });

    this.store
      .select(selectCoursesLoading)
      .pipe(takeUntil(this.destroy$))
      .subscribe((loading) => {
        this.isLoading = loading;
      });

    this.store
      .select(selectCoursesError)
      .pipe(takeUntil(this.destroy$))
      .subscribe((error) => {
        this.errorMessage = error ?? '';
      });

    this.store
      .select(selectAllCourses)
      .pipe(
        tap((courses) => console.log(`Courses loaded: ${courses.length}`)),
        takeUntil(this.destroy$)
      )
      .subscribe((courses) => {
        this.courses = courses.filter((course) => course.credits > 0);
      });

    this.store.dispatch(loadCourses());

    this.selectedCourseId$
      .pipe(
        tap(() => {
          this.selectedCourseStudents = [];
        }),
        switchMap((courseId) => this.enrollmentService.getStudentsByCourse(courseId)),
        takeUntil(this.destroy$)
      )
      .subscribe((students) => {
        this.selectedCourseStudents = students;
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onSearchChange(): void {
    this.router.navigate(['/courses'], {
      queryParams: { search: this.searchTerm || null }
    });
  }

  trackByCourseId(index: number, course: Course): number {
    return course.id;
  }

  onEnroll(id: number): void {
    const selectedCourse = this.courses.find((course) => course.id === id);

    this.enrollmentService.enroll(id);

    this.selectedCourseId = id;
    this.selectedCourseId$.next(id);

    if (selectedCourse) {
      this.enrollmentMessage = `Successfully enrolled in ${selectedCourse.name}!`;
      alert(`Successfully enrolled in ${selectedCourse.name}`);
    }
  }
}
