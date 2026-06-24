
//Ejercicio 1

const caja = document.getElementById('miCaja');
const input = document.getElementById('miInput');
const btn = document.getElementById('btnCambiar');

btn.addEventListener('click', () => {
  const texto = input.value || 'texto vacío';
  caja.innerHTML = '<h3>' + texto + '</h3>';
});

//#####################################################

//Ejercicio 2

const diasSemana = ['Lunes', 'Martes', 'Miercoles'];

const boton = document.getElementById('btnAgregar');
const lista = document.getElementById('listaDias');

boton.addEventListener("click", () => {
    lista.innerHTML = "";

    diasSemana.forEach(dia => {
        lista.innerHTML += `<li>${dia}</li>`;
    });
})

//####################################################

//Ejercicio 3

const productos = [
  { id:1, 
    nombre:"Laptop",  
    precio:1500, 
    stock:10, 
    categoria:"Tech", 
    marca:"Dell", 
    color:"Negro",  
    garantia:"2 años" 
  },
  { id:2, 
    nombre:"Mouse",   
    precio:25,   
    stock:50, 
    categoria:"Tech", 
    marca:"Logi", 
    color:"Blanco", 
    garantia:"1 año"  
  },
  { id:3, 
    nombre:"Monitor", 
    precio:300,  
    stock:8,  
    categoria:"Tech", 
    marca:"LG",   
    color:"Negro",  
    garantia:"3 años" 
  },
  //5 productos agregados abajo
  { id: 4, 
    nombre: "Teclado", 
    precio: 45,  
    stock: 30,  
    categoria: "Tech", 
    marca: "HyperX",   
    color: "Negro",  
    garantia: "2 años" 
  },
  { id: 5, 
    nombre: "Auriculares", 
    precio: 80,  
    stock: 20,  
    categoria: "Tech", 
    marca: "Sony",   
    color: "Rojo",  
    garantia: "1 año" 
  },
  { id: 6, 
    nombre: "Tablet", 
    precio: 400,  
    stock: 15,  
    categoria: "Tech", 
    marca: "Samsung",   
    color: "Gris",  
    garantia: "2 años" 
  },
  { id: 7, 
    nombre: "Impresora", 
    precio: 220,  
    stock: 12,  
    categoria: "Tech", 
    marca: "HP",   
    color: "Blanco",  
    garantia: "2 años" 
  },
  { id: 8, 
    nombre: "Disco SSD", 
    precio: 100,  
    stock: 40,  
    categoria: "Tech", 
    marca: "Kingston",   
    color: "Negro",  
    garantia: "3 años" 
  },
];

const laTabla = document.getElementById('contenedor');
const mapProductos = productos.map(producto => {
    return `<tr>
                <td>${producto.nombre}</td>
                <td>${producto.precio}</td>
            </tr>`;
}).join('');

const htmlTabla = `
        <table>
            <thead>
                <tr>
                    <td>NOMBRE</td>
                    <td>PRECIO</td>
                </tr>
            </thead>
            <tbody>
                ${mapProductos}
            </tbody>
        </table>`;

laTabla.innerHTML = htmlTabla;

//#################################################

//Extra

const vidaSpan = document.getElementById("vida");
const btnGolpe = document.getElementById("btnGolpe");
const mensaje = document.getElementById("mensaje");

let vida = 800;

btnGolpe.addEventListener("click", () => {
  if (vida > 0) {
    vida -= 50;

    if (vida < 0) {
      vida = 0;
    }

    vidaSpan.innerHTML = vida;

    if (vida === 0) {
      mensaje.innerHTML = "GANASTE venciste al jefe";
      btnGolpe.disabled = true;
    }
  }
});
