import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'tdForm';
  @ViewChild('signUpForm')signUpForm!:NgForm

  userDetails={
    userName:"IamJhonDoe",
    email:"jhonDoe1@gmail.com",
    scereteQuestion:"FavouriteSport",
    answer: "chess",
    isSubscribed: true,
   modeOfContact:"phone"
  }
  onNgSubmit(){
    if(this.signUpForm.valid){
    console.log(this.signUpForm)
    console.log(this.signUpForm.value)
      this.signUpForm.reset()
    }
  }
  onPatch(){
    this.signUpForm.form.patchValue(this.userDetails)
  }
}
