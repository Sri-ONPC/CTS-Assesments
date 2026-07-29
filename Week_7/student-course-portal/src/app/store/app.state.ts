import { Course } from '../models/course.model';

export interface CourseState {
  courses: Course[];
  loading: boolean;
  error: string | null;
}

export interface EnrollmentState {
  enrolledCourseIds: number[];
}

export interface AppState {
  courses: CourseState;
  enrollment: EnrollmentState;
}
