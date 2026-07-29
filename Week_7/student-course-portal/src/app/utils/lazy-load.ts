export function loadChildren() {
  return import('../features/enrollment/enrollment.module').then((m) => m.EnrollmentModule);
}
