import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { listaUsuario } from './app/app';

bootstrapApplication(listaUsuario, appConfig)
  .catch((err) => console.error(err));
