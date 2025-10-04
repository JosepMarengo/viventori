
import { Component } from '@angular/core';
import { Router } from '@angular/router';



@Component({
  selector: 'app-index',
  standalone: true,
  imports: [],
  templateUrl: './index.component.html',
  styleUrl: './index.component.scss'
})
export class IndexComponent {
  constructor(private router: Router){}

  inicio(): void{
    this.router.navigate(['/inicio']);
  }

  contacto(): void{
    this.router.navigate(['/contacto']);
  }

  blog(): void{
    this.router.navigate(['/blog']);
  }

  servicios(): void{
    this.router.navigate(['/servicios']);
  }
}
