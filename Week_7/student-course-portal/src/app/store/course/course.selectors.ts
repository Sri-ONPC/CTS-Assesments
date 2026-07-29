import { createFeatureSelector, createSelector } from '@ngrx/store';
import { CourseState } from './course.reducer';
import { Course } from '../../models/course.model';

export const selectCourseState = createFeatureSelector<CourseState>('courses');

export const selectAllCourses = createSelector(
  selectCourseState,
  (state) => state.courses
);

export const selectCoursesLoading = createSelector(
  selectCourseState,
  (state) => state.loading
);

export const selectCoursesError = createSelector(
  selectCourseState,
  (state) => state.error
);

export const selectCourseCount = createSelector(
  selectAllCourses,
  (courses) => courses.length
);

export const selectCourseById = createSelector(
  selectAllCourses,
  (courses: Course[], props: { id: number }) => courses.find((course) => course.id === props.id)
);
