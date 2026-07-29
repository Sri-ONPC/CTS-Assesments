import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, switchMap } from 'rxjs';
import { Store } from '@ngrx/store';
import { Course } from '../../models/course.model';
import { Enrollment } from '../../models/enrollment.model';
import { Student } from '../../models/student.model';
import { CourseService } from '../course/course.service';
import { enrollCourse, unenrollCourse } from '../../store/enrollment/enrollment.actions';
import { selectEnrolledCourseIds } from '../../store/enrollment/enrollment.selectors';
import { AppState } from '../../store/app.state';

@Injectable({
  providedIn: 'root'
})
export class EnrollmentService {
  private enrolledCourseIds: number[] = [];
  private baseUrl = 'http://localhost:3000';

  constructor(
    private store: Store<AppState>,
    private courseService: CourseService,
    private http: HttpClient
  ) {
    this.store.select(selectEnrolledCourseIds).subscribe((courseIds) => {
      this.enrolledCourseIds = courseIds;
    });
  }

  enroll(courseId: number): void {
    this.store.dispatch(enrollCourse({ courseId }));
  }

  unenroll(courseId: number): void {
    this.store.dispatch(unenrollCourse({ courseId }));
  }

  isEnrolled(courseId: number): boolean {
    return this.enrolledCourseIds.includes(courseId);
  }

  getEnrolledCourses(): Course[] {
    return this.enrolledCourseIds
      .map((id) => this.courseService.getCourseByIdSync(id))
      .filter((course): course is Course => Boolean(course));
  }

  getStudentsByCourse(courseId: number): Observable<Student[]> {
    return this.http.get<Enrollment[]>(`${this.baseUrl}/enrollments?courseId=${courseId}`).pipe(
      switchMap((enrollments) => {
        const studentIds = enrollments.map((enrollment) => enrollment.studentId);
        if (studentIds.length === 0) {
          return of([]);
        }

        const query = studentIds.map((id) => `id=${id}`).join('&');
        return this.http.get<Student[]>(`${this.baseUrl}/students?${query}`);
      })
    );
  }
}
