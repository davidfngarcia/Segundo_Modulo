import { Routes } from '@angular/router';
import { UsuarioPage } from './page/usuario/usuario.page';
import { productoPage } from './page/producto/producto.page';

export const routes: Routes = [
    {
        path: '',
        component:UsuarioPage , 
   },
   {
        path:'producto',
        component:productoPage,
   }
];

