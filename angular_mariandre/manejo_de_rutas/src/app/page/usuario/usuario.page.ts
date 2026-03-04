import { Component, computed, signal } from "@angular/core";

interface Usuario {
    id: number,
    nombre: string;
    apellido: string;
    correoElectronico?: string;
    contrasenia?: string;
    fechaDeNacimiento?: number;
    numeroDeTelefono: number;
}

@Component({
    templateUrl: "./usuario.Page.html" 
})

export class UsuarioPage {
    id = signal(0);
    nombre = signal('');
    apellido = signal('');
    correoElectronico = signal('');
    contrasenia = signal('');
    fechaDeNacimiento = signal(0);
    numeroDeTelefono = signal(0);

    usuario = signal<Usuario[]>([
        {
            id: 0, nombre: 'mariandre', apellido: 'López', correoElectronico: 'hola77@gmail.com', contrasenia: 'hola489', fechaDeNacimiento: 6 / 9 / 2006,
            numeroDeTelefono: 1234-5678
        },
    ]);

    agregar() {
        if (!this.id() || !this.nombre() || !this.apellido() || !this.correoElectronico() || !this.contrasenia() || !this.fechaDeNacimiento() || !this.numeroDeTelefono() || this.numeroDeTelefono() <= 8) {
            return;
        }
        const newUser: Usuario = {
            id: this.usuario().length + 1,
            nombre: this.nombre(),
            apellido: this.apellido(),
            correoElectronico: this.correoElectronico(),
            contrasenia: this.contrasenia(),
            fechaDeNacimiento: this.fechaDeNacimiento(),
            numeroDeTelefono: this.numeroDeTelefono(),
        };
        this.usuario.update((list) => [...list, newUser]);
        this.resetFields();

    }
    resetFields() {
        this.id.set(0),
        this.nombre.set(''),
        this.apellido.set(''),
        this.correoElectronico.set(''),
        this.contrasenia.set(''),
        this.fechaDeNacimiento.set(0),
        this.numeroDeTelefono.set(0)
    }
}

