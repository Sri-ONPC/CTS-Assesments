import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideMockStore, MockStore } from '@ngrx/store/testing';
import { CourseListComponent } from './course-list.component';
import { CourseCard } from '../../components/course-card/course-card';
import { Course } from '../../models/course.model';
import { of } from 'rxjs';
import { ActivatedRoute } from '@angular/router';
import { HttpClientTestingModule } from '@angular/common/http/testing';

describe('CourseListComponent (with MockStore)', () => {
  let fixture: ComponentFixture<CourseListComponent>;
  let component: CourseListComponent;
  let store: MockStore<any>;

  const mockCourses: Course[] = [
    { id: 1, name: 'A', code: 'A1', credits: 3, gradeStatus: 'pending' },
    { id: 2, name: 'B', code: 'B1', credits: 4, gradeStatus: 'passed' }
  ];

  const initialState = {
    courses: { courses: mockCourses, loading: false, error: null },
    enrollment: { enrolledCourseIds: [] }
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CourseListComponent, CourseCard, HttpClientTestingModule],
      providers: [
        provideMockStore({ initialState }),
        { provide: ActivatedRoute, useValue: { queryParamMap: of(new Map()) } }
      ],
      teardown: { destroyAfterEach: false }
    }).compileComponents();

    store = TestBed.inject(MockStore);
    fixture = TestBed.createComponent(CourseListComponent);
    component = fixture.componentInstance;
  });

  it('should render all course cards from mock store', () => {
    fixture.detectChanges();

    const cards = fixture.debugElement.queryAll(By.css('.course-card'));
    expect(cards.length).toBe(mockCourses.length);
  });

  it('should show loading indicator when store sets loading', () => {
    fixture.detectChanges();

    // set loading true and empty courses
    store.setState({ courses: { courses: [], loading: true, error: null }, enrollment: { enrolledCourseIds: [] } });
    fixture.detectChanges();

    const text = fixture.nativeElement.textContent;
    expect(text).toContain('Loading courses...');
  });
});
