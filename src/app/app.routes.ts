import { Routes } from '@angular/router';
import { IndexComponent } from './index/index.component';
import { InicioComponent } from './inicio/inicio.component';
import { ContactoComponent } from './contacto/contacto.component';
import { BlogComponent } from './blog/blog.component';
import { ServiciosComponent } from './servicios/servicios.component';

export const routes: Routes = [] =[
    { 
        path: '',
        children: [
            {
                path: 'index',
                title: 'Viventori',
                component: IndexComponent
              },{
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
                    path: 'servicios',
                    title: 'Viventori',
                    component: ServiciosComponent
                }

            ]
    }


]



;
