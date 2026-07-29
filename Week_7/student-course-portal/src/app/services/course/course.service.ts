import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, catchError, map, tap } from 'rxjs';
import { Course } from '../../models/course.model';

@Injectable({
  providedIn: 'root'
})
export class CourseService {
  private baseUrl = 'http://localhost:3000';
  private localDataUrl = '/db.json';
  private coursesSubject = new BehaviorSubject<Course[]>([]);
  courses$ = this.coursesSubject.asObservable();

  constructor(private http: HttpClient) {}

  getCourses(): Observable<Course[]> {
    return this.http.get<Course[]>(`${this.baseUrl}/courses`).pipe(
      tap((courses) => this.coursesSubject.next(courses)),
      catchError(() => this.loadLocalCourses())
    );
  }

  private loadLocalCourses(): Observable<Course[]> {
    return this.http.get<{ courses: Course[] }>(this.localDataUrl).pipe(
      map((data) => data.courses ?? []),
      tap((courses) => this.coursesSubject.next(courses))
    );
  }

  getCourseById(id: number): Observable<Course> {
    return this.http.get<Course>(`${this.baseUrl}/courses/${id}`);
  }

  createCourse(course: Course): Observable<Course> {
    return this.http.post<Course>(`${this.baseUrl}/courses`, course).pipe(
      tap((createdCourse) => {
        this.coursesSubject.next([...this.coursesSubject.value, createdCourse]);
      })
    );
  }

  updateCourse(id: number, course: Course): Observable<Course> {
    return this.http.put<Course>(`${this.baseUrl}/courses/${id}`, course).pipe(
      tap((updatedCourse) => {
        const courses = this.coursesSubject.value.map((currentCourse) =>
          currentCourse.id === id ? updatedCourse : currentCourse
        );
        this.coursesSubject.next(courses);
      })
    );
  }

  deleteCourse(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/courses/${id}`).pipe(
      tap(() => {
        this.coursesSubject.next(this.coursesSubject.value.filter((course) => course.id !== id));
      })
    );
  }

  getCoursesSync(): Course[] {
    return this.coursesSubject.value;
  }

  getCourseByIdSync(id: number): Course | undefined {
    return this.coursesSubject.value.find((course) => course.id === id);
  }

  get currentCourses(): Course[] {
    return this.coursesSubject.value;
  }
}
