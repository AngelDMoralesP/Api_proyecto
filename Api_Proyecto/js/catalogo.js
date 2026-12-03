document.addEventListener("DOMContentLoaded", async() =>{

    const contenedor = document.getElementById("productos");
    const mensaje = document.getElementById("mensaje");

    const sesion = JSON.parse(sessionStorage.getItem('sesionActiva'));
    const rol = sesion.rol;

    try {
        var res = await fetch('https://dummyjson.com/products');
        //depuracion
        console.log("inputUser");

        if (!res.ok){
            throw new Error("Error en la peticion");
        }
        var data  =  await res.json();

        contenedor.innerHTML = "";

        for(const element of data.products ) {

            contenedor.innerHTML += `
                <div class="col">
                    <div class="card h-100 shadow border-secondary" style="background-color: #1a1a1a;">
                        <img src="${element.thumbnail}" class="card-img-top p-2" alt="Producto" style="height: 150px; object-fit: contain;">

                        <div class="card-body d-flex flex-column">
                            <h5 class="card-title text-light">${element.title}</h5>

                            <h6 class="text-primary fw-bold" id="precio${element.id}">$ ${element.price}</h6>

                            <div class="mb-3">
                                <span class="badge bg-secondary">${element.category}</span>
                            </div>

                            <button class="btn mt-auto" id="boton${element.id}"></button>
                        </div>
                     </div>
                </div>
                `
                let boton = document.getElementById(`boton${element.id}`);

if (rol === "Administrador") {

    boton.textContent = "Cambiar precio";
    boton.classList.add("btn-danger");

} else if (rol === "Cliente") {

    boton.textContent = "Agregar al carrito";
    boton.classList.add("btn-primary");

}

// Asignar el evento
boton.addEventListener("click", () => {
    console.log("Botón presionado:", element.id);
    accionDinamica(element);
});
        }
        
    } catch (error) {
        mensaje.textContent = "Error al encontrar productos.";
        console.error(error);
    }

});
// funcion para cerrar sesion 
function cerraSesion(){
    sessionStorage.removeItem('sesionActiva');
    window.location.href="login.html"
} 

//funcion para cada accion de roles
function accionDinamica(producto) {
    console.log("hola");

    const sesion = JSON.parse(sessionStorage.getItem("sesionActiva"));

    if (!sesion) {
        window.location.href = "login.html";
        return;
    }

    if (sesion.rol === "Administrador") {

        let nuevoPrecio = prompt("Nuevo precio", producto.price);

        if (nuevoPrecio === null || nuevoPrecio.trim() === "") {
            return;
        }

        nuevoPrecio = Number(nuevoPrecio);

        if (isNaN(nuevoPrecio) || nuevoPrecio <= 0) {
            alert("Ingresa un precio válido");
            return;
        }

        producto.price = nuevoPrecio;

        const precioElemento = document.getElementById(`precio${producto.id}`);

        precioElemento.textContent = `$ ${producto.price}`;

        alert("Precio actualizado correctamente");

    } else if (sesion.rol === "Cliente") {

        setElement(producto);

        alert("Producto agregado al carrito");

    }
}

// Función para verificar el acceso dependiendo del rol
function verificarAcceso(rolRequerido){
    const sesion = JSON.parse(sessionStorage.getItem('sesionActiva'))

    if(!sesion){
        window.location.href="index.html"
    }else if(sesion.rol !== rolRequerido){
        window.location.href=sesionActiva.url;
    }else{
        console.log("sesion verificada");
    }
}

if (rol === "Cliente") {
     document.getElementById("carrito").addEventListener("click", (e) => {
    e.preventDefault();
    window.location.href = "carrito.html";
});

}


function setElement(element) {
    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    carrito.push(element);
    localStorage.setItem("carrito", JSON.stringify(carrito));

}