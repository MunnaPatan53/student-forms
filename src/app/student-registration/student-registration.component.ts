
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-student-registration',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './student-registration.component.html',
  styleUrl: './student-registration.component.css'
})
export class StudentRegistrationComponent {

  student = {
    name: '',
    email: '',
    age: ''
  };

  submitForm() {
    console.log('Student Details:', this.student);
    alert('Registration Successful!');
  }
}
