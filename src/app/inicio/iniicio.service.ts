import { Injectable } from '@angular/core';
import { environments } from '../../environments/environments.developments';
import { Inicio_back} from './inicio.model';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import Swal from "sweetalert2"
import { catchError, Observable } from 'rxjs';
import { error } from 'console';


@Injectable({
  providedIn: 'root'
})
export class InicioService {
private readonly API_URL =`${environments.apiURL}/products`
producData!: Inicio_back;
  constructor(private http: HttpClient) { 
  }

 addinicio(inicio:Inicio_back): void{
   this.http.post<any>(this.API_URL,inicio)//el any es para recibir datos que va de la mano con el post
    .subscribe({
      next: (data)=>{
        Swal.fire({
          icon: "success",
          title: "Vino agregado",
          text: `se genero el N° de ID #  ${data.id}`, //el id se jala del backend
        }).then(function(){
          window.location.reload();
        })
        },
      error: (err: HttpErrorResponse) =>{
        console.log(err.name + ' ' + err.message);
        if(err.status=== 403){
          Swal.fire({
            icon: "error",
            title: "Error de solicitud",
            text: "Hubo un problema, intentelo mas tarde"
          })
        }
      },
    })
 }
 getProductID(idProduct: string): Observable<Inicio_back>{
  return this.http.get<Inicio_back>(this.API_URL +"/"+ idProduct)
  .pipe(
    catchError((err: HttpErrorResponse)=>{
      console.log(err.name + ' ' + err.message);
        if(err.status=== 403){
          Swal.fire({
            icon: "error",
            title: "Error de solicitud",
            text: `Hubo un problema con la solicitud. Por favor, verifica los datos`,
          })
        }
        throw err;
    })
  )
}
updateProduct(idProduct: string, product:Inicio_back): Observable<any>{
  return this.http.put<any>(`${this.API_URL}/${idProduct}`, product)
  .pipe(
    catchError((err: HttpErrorResponse)=>{
      console.log(err.name + ' ' + err.message);
        if(err.status=== 403){
          Swal.fire({
            icon: "error",
            title: "Error de solicitud",
            text: `Hubo un problema con la solicitud. Por favor, verifica los datos`,
          })
        }
        throw err;
    })
  )
}
}
