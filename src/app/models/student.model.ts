import { Course } from './course.model';

export interface Student {
  studentId?: number;
  name: string;
  email: string;
  mobileNumber: string;
  courses?: Course[];
  address: string;
  gender: string;
  dateOfBirth: string | Date;
}
