
import { Component } from '@angular/core';
import {
  FormGroup,
  FormControl,
  Validators,
  ReactiveFormsModule
} from '@angular/forms';

@Component({
  selector: 'app-reactive-registration',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './reactive-registration.component.html',
  styleUrl: './reactive-registration.component.css'
})
export class ReactiveRegistrationComponent {
// Git practice: Reactive registration feature
  studentForm = new FormGroup({

    name: new FormControl('', [
      Validators.required,
      Validators.minLength(3)
    ]),

    email: new FormControl('', [
      Validators.required,
      Validators.email
    ]),

    age: new FormControl('', [
      Validators.required,
      Validators.min(18)
    ])

  });

  submitForm() {

    if (this.studentForm.valid) {

      console.log(this.studentForm.value);

      alert('Registration Successful!');

      this.studentForm.reset();
    }
  }
}
