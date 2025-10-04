import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule, UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatError, MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { ActivatedRoute, Router } from '@angular/router';
import { Inicio_back } from '../inicio/inicio.model';
import { InicioService } from '../inicio/iniicio.service';
import { Route } from '@angular/router';
import { title } from 'node:process';
import { error } from 'node:console';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [CommonModule, 
    FormsModule, 
    ReactiveFormsModule, 
    MatFormFieldModule, 
    MatInputModule, 
    MatCardModule, MatError,MatButtonModule,],
  templateUrl: './blog.component.html',
  styleUrl: './blog.component.scss'
})
export class BlogComponent {
  showLoading = false;
  disable = false;
  message: any;
  checked = false;
  hasUnitNumber = false;

  inicio: any;
  inicioform: UntypedFormGroup;
  
  productId!: string;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    public InicioService: InicioService, 
    private fb: UntypedFormBuilder  
  ){
    const blank ={} as Inicio_back;
    this.inicio = new Inicio_back(blank);
    this.inicioform = this.createInicioForm();
  }
  ngOnInit():void{
    this.productId = this.route.snapshot.paramMap.get('productId')?? '';
    this.getProductID();
  }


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
    this.router.navigate(['/inicio']);
  }

   getProductID(): void {
  
     this.InicioService.getProductID(this.productId).subscribe(
       (inicio: any)=>{
        this.inicio = inicio
        this.inicioform.patchValue({
          title: this.inicio.title,
          price: this. inicio.price,
          description: this.inicio.description,
          categoryId: this.inicio.category.id,
          images: ["https://placeimg.com/640/480/any"]
       });
    },
    (error)=>{
      console.error(error);
      alert('Ocurrio un error')
    }
  );

} 
updateProduct(): void {
   this.InicioService.updateProduct(this.productId, this.inicioform.value).subscribe(
    (data: any)=>{
      Swal.fire({
        icon: "success",
        title: "Producto actualizado con éxito",
        text: `Se actualizó el producto con id # ${data.id}`,
      }).then(function(){
        window.location.reload();
      })
 },
 (error)=>{
   console.error(error);
   alert('Ocurrio un error')
 }
);

}
}

