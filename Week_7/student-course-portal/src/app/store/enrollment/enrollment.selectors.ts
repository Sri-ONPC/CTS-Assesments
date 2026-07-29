import { createFeatureSelector, createSelector } from '@ngrx/store';
import { EnrollmentState } from './enrollment.reducer';

export const selectEnrollmentState = createFeatureSelector<EnrollmentState>('enrollment');

export const selectEnrolledCourseIds = createSelector(
  selectEnrollmentState,
  (state) => state.enrolledCourseIds
);

export const selectIsCourseEnrolled = createSelector(
  selectEnrolledCourseIds,
  (enrolledCourseIds: number[], props: { courseId: number }) =>
    enrolledCourseIds.includes(props.courseId)
);
