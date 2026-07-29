import { createAction, props } from '@ngrx/store';
import { Course } from '../../models/course.model';

export const loadCourses = createAction('[Course API] Load Courses');
export const loadCoursesSuccess = createAction(
  '[Course API] Load Courses Success',
  props<{ courses: Course[] }>()
);
export const loadCoursesFailure = createAction(
  '[Course API] Load Courses Failure',
  props<{ error: string }>()
);

export const createCourse = createAction(
  '[Course API] Create Course',
  props<{ course: Course }>()
);
export const createCourseSuccess = createAction(
  '[Course API] Create Course Success',
  props<{ course: Course }>()
);
export const createCourseFailure = createAction(
  '[Course API] Create Course Failure',
  props<{ error: string }>()
);
