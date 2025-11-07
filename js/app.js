//ARRAY DEL REGISTRO DE AUTOS
let autos =[];

//OBJETO PROTOTIPO
function Automovil(marca,modelo,color,anio,titular){
    this.marca = marca;
    this.modelo = modelo;
    this.color = color;
    this.anio = anio;
    this.titular = titular;
    this.idRegistro = (autos.length + 1).toString().padStart(4,'0');
    this.venderAutomovil = function(titular){
        this.titular = titular;
    }
    this.verAuto = function(){
        return `${this.idRegistro}: ${this.marca} ${this.modelo} - ${this.anio} - ${this.titular}`;
    }       
    this.encender = function(){
        alert('El motor esta en marcha');
    }
}


//INICIO AREA PRUEBAS
// let auto1 = new Automovil('Seat','Ibiza','Verde',1997,'Alejandro');
// autos.push(auto1);
// let auto2 = new Automovil('Peugeot','309','Gris',1986,'Claudio');
// autos.push(auto2);
// let auto3 = new Automovil('Jeep','Renegade','Blanco',2024,'Raymond');
// autos.push(auto3);
//FIN AREA PRUEBAS

//FUNCION PARA REGISTRAR COCHE
function registrar(){
    let marca = document.getElementById('marca').value;
    let modelo = document.getElementById('modelo').value;
    let color = document.getElementById('color').value;
    let anio = document.getElementById('anio').value;
    let titular = document.getElementById('titular').value;
    let auto = new Automovil(marca,modelo,color,anio,titular);
    autos.push(auto);
    alert('Nuevo registro efectuado');
    document.getElementById('marca').value ='';
    document.getElementById('modelo').value ='';
    document.getElementById('color').value ='';
    document.getElementById('anio').value ='';
    document.getElementById('titular').value ='';
}

//FUNCION PARA CAMBIAR EL TITULAR
function cambiarTitular(){
    let idEntrada = document.getElementById('idRegistro').value;
    let id = idEntrada.toString().padStart(4,'0');
    let titularMod = document.getElementById('titularMod').value;
    autos[id-1].venderAutomovil(titularMod);
    alert('Cambio de titular realizado con exito')
    document.getElementById('idRegistro').value ='';
    document.getElementById('titularMod').value = '';

}

//FUNCION PARA VER EL REGISTRO COMPLETO
function verRegistro(){
    let salida = '';
    for (let i=0; i< autos.length; i++){
        salida = salida + `<li>${autos[i].verAuto()}</li>`;
    }
    document.getElementById('salida').innerHTML= salida;
}

//FUNCION PARA BUSCAR POR ID DE REGISTRO
function buscarRegistro(){
    let numReg = document.getElementById('idRegistrobus').value;
    let numero = numReg.toString().padStart(4,'0');
    let mensaje = '';
    for (let i = 0; i<autos.length;i++){
        if (numero == autos[i].idRegistro){
            mensaje = mensaje + `<li>${autos[i].verAuto()}</li>`;
        }
    }
    document.getElementById('salidaRegistro').innerHTML= mensaje;
}