import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { CourseService } from './course.service';
import { Course } from '../../models/course.model';

describe('CourseService', () => {
  let service: CourseService;
  let httpMock: HttpTestingController;

  const mockCourses: Course[] = [
    { id: 1, name: 'A', code: 'A1', credits: 3, gradeStatus: 'pending' },
    { id: 2, name: 'B', code: 'B1', credits: 4, gradeStatus: 'passed' }
  ];

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [CourseService]
    });

    service = TestBed.inject(CourseService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('getCourses() should GET courses from backend', (done) => {
    service.getCourses().subscribe((courses) => {
      expect(courses.length).toBe(2);
      expect(courses).toEqual(mockCourses);
      done();
    });

    const req = httpMock.expectOne('http://localhost:3000/courses');
    expect(req.request.method).toBe('GET');
    req.flush(mockCourses);
  });

  it('getCourses() should fallback and then error if both remote and local fail', (done) => {
    service.getCourses().subscribe({
      next: () => fail('expected an error'),
      error: (err) => {
        expect(err).toBeTruthy();
        done();
      }
    });

    const req1 = httpMock.expectOne('http://localhost:3000/courses');
    req1.flush('Server error', { status: 500, statusText: 'Server Error' });

    const req2 = httpMock.expectOne('/db.json');
    req2.flush('Not found', { status: 500, statusText: 'Not Found' });
  });
});
