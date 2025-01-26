import { PayStudent } from './pay-student';
import { Student } from './student';

export interface PayData {
  student: Student;
  paiements: PayStudent[];
}
