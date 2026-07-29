import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { AbstractControl, AsyncValidatorFn, FormArray, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { CanComponentDeactivate } from '../../guards/unsaved-changes.guard';

@Component({
  selector: 'app-reactive-enrollment-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './reactive-enrollment-form.component.html',
  styleUrl: './reactive-enrollment-form.component.css'
})
export class ReactiveEnrollmentFormComponent implements OnInit, CanComponentDeactivate {
  public enrollForm!: FormGroup;
  submitted = false;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.enrollForm = this.fb.group({
      studentName: ['', [Validators.required, Validators.minLength(3)]],
      studentEmail: ['', [Validators.required, Validators.email], [this.simulateEmailCheck()]],
      courseId: ['', [Validators.required, this.noCourseCode()]],
      preferredSemester: ['Odd'],
      agreeToTerms: [false, Validators.requiredTrue],
      additionalCourses: this.fb.array([])
    });
  }

  get additionalCourses(): FormArray {
    // This getter keeps the template cleaner than repeatedly casting the FormArray in the template.
    return this.enrollForm.get('additionalCourses') as FormArray;
  }

  addCourse(): void {
    this.additionalCourses.push(this.fb.control('', Validators.required));
  }

  removeCourse(index: number): void {
    this.additionalCourses.removeAt(index);
  }

  noCourseCode(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = control.value;
      if (typeof value === 'string' && value.startsWith('XX')) {
        return { noCourseCode: true };
      }
      return null;
    };
  }

  simulateEmailCheck(): AsyncValidatorFn {
    return (control: AbstractControl): Promise<ValidationErrors | null> => {
      return new Promise((resolve) => {
        setTimeout(() => {
          if (control.value && control.value.includes('test@')) {
            resolve({ emailTaken: true });
          } else {
            resolve(null);
          }
        }, 800);
      });
    };
  }

  canDeactivate(): boolean {
    if (!this.enrollForm || !this.enrollForm.dirty) {
      return true;
    }

    return window.confirm('You have unsaved changes. Leave?');
  }

  onSubmit(): void {
    console.log(this.enrollForm.value);
    // value does not include disabled controls while getRawValue() includes all controls.
    console.log(this.enrollForm.getRawValue());

    if (this.enrollForm.valid) {
      this.submitted = true;
    }
  }

  resetForm(): void {
    this.enrollForm.reset({
      preferredSemester: 'Odd',
      agreeToTerms: false,
      additionalCourses: []
    });
    this.submitted = false;
  }
}

type ValidatorFn = (control: AbstractControl) => ValidationErrors | null;
