class Animal {
    comer(){
        console.log('el animal esta comiendo ');
    }
}

class Gato extends Animal{
    maullar(){
        console.log('miau');
    }
}

const gato = new Gato();
gato.comer();
gato.maullar();


class Persona {
    nombre:string;
    constructor(nombre:string){
        this.nombre= nombre
    }    
}

class Estudiante extends Persona {
    curso:string;

    constructor(nombre:string,curso:string){
        super(nombre);
        this.curso= curso 
    }
}

const datos = new Estudiante("mariana","programacion")
datos.nombre;
datos.curso;

class Figura {
    dibujar(){
        console.log('dibujando figura');
    }
}

class Circulo extends Figura{
    override dibujar(){
        super.dibujar()
        console.log('dibujando circulo');
    }
}
const circulo = new Circulo();
circulo.dibujar();
