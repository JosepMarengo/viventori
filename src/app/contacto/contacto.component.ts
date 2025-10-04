import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatError, MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Router } from '@angular/router';


@Component({
  selector: 'app-contacto',
  standalone: true,
  imports: [CommonModule, 
    FormsModule, 
    ReactiveFormsModule, 
    MatFormFieldModule, 
    MatInputModule, 
    MatCardModule, MatError,MatButtonModule,],
  templateUrl: './contacto.component.html',
  styleUrl: './contacto.component.scss'
})
export class ContactoComponent {
id:number;
  constructor(
    private router: Router,){
      this.id =0;

    }
  regresar(): void{
    this.router.navigate(['/index'])
  }

  Consult(){
    if(this.id){
    this.router.navigate(['/blog',this.id])
    }
  }
}

