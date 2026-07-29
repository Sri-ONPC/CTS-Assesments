import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, of, switchMap } from 'rxjs';
import { CourseService } from '../../services/course/course.service';
import {
  createCourse,
  createCourseFailure,
  createCourseSuccess,
  loadCourses,
  loadCoursesFailure,
  loadCoursesSuccess
} from './course.actions';

@Injectable()
export class CourseEffects {
  readonly loadCourses$;
  readonly createCourse$;

  constructor(actions$: Actions, courseService: CourseService) {
    this.loadCourses$ = createEffect(() =>
      actions$.pipe(
        ofType(loadCourses),
        switchMap(() =>
          courseService.getCourses().pipe(
            map((courses) => loadCoursesSuccess({ courses })),
            catchError((error) =>
              of(
                loadCoursesFailure({
                  error: error?.message ?? 'Failed to load courses'
                })
              )
            )
          )
        )
      )
    );

    this.createCourse$ = createEffect(() =>
      actions$.pipe(
        ofType(createCourse),
        switchMap(({ course }) =>
          courseService.createCourse(course).pipe(
            map((createdCourse) => createCourseSuccess({ course: createdCourse })),
            catchError((error) =>
              of(
                createCourseFailure({
                  error: error?.message ?? 'Failed to create course'
                })
              )
            )
          )
        )
      )
    );
  }
}
