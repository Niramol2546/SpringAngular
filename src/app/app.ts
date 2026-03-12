import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms'; // เพื่อใช้ [(ngModel)]
import { Auth } from './auth'; // เพื่อเรียกใช้ Service ที่เราสร้าง
import { CommonModule } from '@angular/common'; // สำหรับใช้พวก *ngIf

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Login');
  user = { username: '', password: '' };
    message = '';

    constructor(private authService: Auth) {}

      onSubmit() {
        this.authService.login(this.user).subscribe({
          next: (res: any) => {
            this.message = res.message;
            alert('สำเร็จ!' + this.message);
          },
          error: (err: any) => {
            this.message = err.error?.message || 'เกิดข้อผิดพลาดในการเชื่อมต่อ';
            alert('รหัสผ่านผิด' + this.message);
            console.error(err);
          }
        });
    }
}
