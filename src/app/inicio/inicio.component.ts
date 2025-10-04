import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { Inicio_back } from './inicio.model';
import { FormsModule, ReactiveFormsModule, UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatError, MatFormFieldModule } from '@angular/material/form-field'
import { MatInputModule } from '@angular/material/input'
import {MatCardModule} from '@angular/material/card';
import { InicioService } from './iniicio.service';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [CommonModule, 
            FormsModule, 
            ReactiveFormsModule, 
            MatFormFieldModule, 
            MatInputModule, 
            MatCardModule, MatError,MatButtonModule,], //importar todos estos componentes para nuestro formulario
  templateUrl: './inicio.component.html',
  styleUrl: './inicio.component.scss'
})
export class InicioComponent {
  showLoading = false;
  disable = false;
  message: any;
  checked = false;
  hasUnitNumber = false;
  
  inicio: Inicio_back//para jalar datos del back end
  inicioform: UntypedFormGroup //para concatenar con el fomulario
  constructor(
    private router: Router,
    public InicioService: InicioService, //jalamos el service
    private fb: UntypedFormBuilder  
  )
  {//para jalar datos del back y concatenar con el formulario
    const blank ={} as Inicio_back;
    this.inicio = new Inicio_back(blank);
    this.inicioform = this.createInicioForm();
  }
  // @Input() name: string = 'Viventori';
  
  createInicioForm(): UntypedFormGroup{
    return this.fb.group({
    title: [this.inicio.title,[Validators.required]],
    price: [this.inicio.price,[Validators.required]],
    description: [this.inicio.description,[Validators.required]],
    categoryId: [this.inicio.categoryId,[Validators.required]],
    images: [this.inicio.images, [Validators.required]],
    });
  }
  
  regresar(): void{
    this.router.navigate(['/index'])
  }

  //para que el boton registrar, guarde los datos del back
  public async save(){
    try{
      await this.InicioService.addinicio(this.inicioform.getRawValue()); //addnicio se jala del service
    }  catch(error){
       console.error(error);
       alert('Ocurrio un error')
    }

}

}
