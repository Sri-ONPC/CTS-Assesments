import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { EnrollmentService } from '../../services/enrollment/enrollment.service';

@Component({
  selector: 'app-student-profile',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './student-profile.component.html',
  styleUrl: './student-profile.component.css'
})
export class StudentProfileComponent {
  constructor(public enrollmentService: EnrollmentService) {}
}
