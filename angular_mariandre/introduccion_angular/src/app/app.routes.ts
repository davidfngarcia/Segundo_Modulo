import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Usuarios } from './formularios/usuarios/usuarios';
import { Productos } from './formularios/productos/productos';

export const routes: Routes = [
    {path: "home", component: Home},
    {path: "usuarios", component: Usuarios},
    {path: "productos", component:Productos},
];
