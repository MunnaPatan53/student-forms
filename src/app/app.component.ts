
import { Component } from '@angular/core';
import { ReactiveRegistrationComponent } from './reactive-registration/reactive-registration.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ReactiveRegistrationComponent],
  template: '<app-reactive-registration></app-reactive-registration>'
})
export class AppComponent {}
