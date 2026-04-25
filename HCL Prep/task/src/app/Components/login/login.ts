import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Authservices } from '../../Services/authservices';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
username = '';
password = '';

constructor(private auth: Authservices, private router: Router) {}

login() {
  this.auth.login({
    username: this.username,
    password: this.password
  }).subscribe(res => {
    this.auth.saveToken(res.token);
    this.router.navigate(['/dashboard']);
  });
}
}
