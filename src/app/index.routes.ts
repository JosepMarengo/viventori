import { Route } from "@angular/router";
import { InicioComponent } from "./inicio/inicio.component";
import { ContactoComponent } from "./contacto/contacto.component";
import { BlogComponent } from "./blog/blog.component";
import { ServiciosComponent } from "./servicios/servicios.component";

export const INDEX_ROUTE: Route[]= [
    {
        path: 'claim',
        children: [
            {
                path: 'inicio',
                title: 'Viventori',
                component: InicioComponent
              },
              {
                path: 'contacto',
                title: 'Viventori',
                component: ContactoComponent 
              },
              {
                path: 'blog/:id',
                title: 'Viventori',
                component: BlogComponent 
              },
              {
                path: 'sercicios',
                title: 'Viventori',
                component: ServiciosComponent
              }
        ]
    }      
   
]