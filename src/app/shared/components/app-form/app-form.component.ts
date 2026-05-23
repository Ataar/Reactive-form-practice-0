import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-app-form',
  templateUrl: './app-form.component.html',
  styleUrls: ['./app-form.component.scss']
})
export class AppFormComponent {

  title = 'Register Form';
 
registerForm = new FormGroup({

    fullName: new FormControl('', [
      Validators.required,
      Validators.minLength(8)
    ]),

    email: new FormControl('', [
      Validators.required,
      Validators.email
    ]),

    password: new FormControl('', [
      Validators.required,
      Validators.minLength(6)
    ])

  });

  onSubmit() {
    console.log(this.registerForm.value);
    alert('Form Submitted Successfully');
    this.registerForm.reset();
  }


}
