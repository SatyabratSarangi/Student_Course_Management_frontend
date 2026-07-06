import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { StudentService } from '../../services/student.service';
import { CourseService } from '../../services/course.service';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatRadioModule } from '@angular/material/radio';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Course } from '../../models/course.model';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.css'],
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatSnackBarModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatRadioModule,
    MatButtonModule,
    MatIconModule
  ]
})
export class StudentFormComponent implements OnInit {
  studentForm!: FormGroup;
  isEditMode = false;
  availableCourses: Course[] = [];

  constructor(
    private fb: FormBuilder,
    private studentService: StudentService,
    private courseService: CourseService,
    private dialogRef: MatDialogRef<StudentFormComponent>,
    private snackBar: MatSnackBar,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) { }

  ngOnInit(): void {
    this.isEditMode = !!this.data;
    
    this.studentForm = this.fb.group({
      name: [this.data?.name || '', Validators.required],
      email: [this.data?.email || '', [Validators.required, Validators.email]],
      mobileNumber: [this.data?.mobileNumber || '', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      address: [this.data?.address || '', Validators.required],
      gender: [this.data?.gender || '', Validators.required],
      dateOfBirth: [this.data?.dateOfBirth ? new Date(this.data.dateOfBirth) : '', Validators.required],
      courses: [this.data?.courses || []]
    });

    this.courseService.getAllCourses().subscribe({
      next: (courses) => this.availableCourses = courses,
      error: () => this.snackBar.open('Error loading courses', 'Close', { duration: 3000 })
    });
  }

  compareCourses(c1: Course, c2: Course): boolean {
    return c1 && c2 ? c1.courseId === c2.courseId : c1 === c2;
  }

  onSubmit() {
    if (this.studentForm.valid) {
      const studentData = this.studentForm.value;
      
      if (this.isEditMode) {
        this.studentService.updateStudent(this.data.studentId, studentData).subscribe({
          next: (res) => {
            this.snackBar.open('Student updated successfully', 'Close', { duration: 3000 });
            this.dialogRef.close(true);
          },
          error: (err) => {
            this.snackBar.open('Error updating student', 'Close', { duration: 3000 });
          }
        });
      } else {
        this.studentService.addStudent(studentData).subscribe({
          next: (res) => {
            this.snackBar.open('Student added successfully', 'Close', { duration: 3000 });
            this.dialogRef.close(true);
          },
          error: (err) => {
            this.snackBar.open('Error adding student', 'Close', { duration: 3000 });
          }
        });
      }
    }
  }

  onCancel() {
    this.dialogRef.close(false);
  }
}
