import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { SimpleChange } from '@angular/core';
import { CourseCard } from './course-card';
import { Course } from '../../models/course.model';

describe('CourseCard (standalone)', () => {
  let fixture: ComponentFixture<CourseCard>;
  let component: CourseCard;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CourseCard]
    }).compileComponents();

    fixture = TestBed.createComponent(CourseCard);
    component = fixture.componentInstance;
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should render course name from @Input()', () => {
    const testCourse: Course = {
      id: 1,
      name: 'Data Structures',
      code: 'CS101',
      credits: 4,
      gradeStatus: 'passed'
    };

    component.course = testCourse;
    fixture.detectChanges();

    const h3 = fixture.debugElement.query(By.css('h3'));
    expect(h3.nativeElement.textContent).toContain('Data Structures');
  });

  it('should emit enrollRequested on Enroll button click', () => {
    const testCourse: Course = {
      id: 1,
      name: 'Data Structures',
      code: 'CS101',
      credits: 4,
      gradeStatus: 'passed'
    };

    component.course = testCourse;
    fixture.detectChanges();

    const emitSpy = spyOn(component.enrollRequested, 'emit');

    const btn = fixture.debugElement.query(By.css('.enroll-btn'));
    btn.nativeElement.click();

    expect(emitSpy).toHaveBeenCalledWith(1);
  });

  it('should log messages on ngOnChanges', () => {
    const testCourse: Course = {
      id: 1,
      name: 'Data Structures',
      code: 'CS101',
      credits: 4,
      gradeStatus: 'passed'
    };

    const consoleSpy = spyOn(console, 'log');

    const changes: any = {
      course: new SimpleChange(undefined, testCourse, true)
    };

    component.ngOnChanges(changes);

    expect(consoleSpy).toHaveBeenCalled();
    const calls = consoleSpy.calls.allArgs();
    // One of the calls should include 'Current value:' and the new course
    const hasCurrent = calls.some((args) => args[0] === 'Current value:' && args[1] === testCourse);
    expect(hasCurrent).toBeTrue();
  });
});
