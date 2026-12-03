document.addEventListener("DOMContentLoaded", async () => {

    const contenedor = document.getElementById("productos");
    const mensaje = document.getElementById("mensaje");
    const sesion = JSON.parse(sessionStorage.getItem("sesionActiva"));

    // Verificar que exista una sesion
    if (!sesion) {
        window.location.href = "index.html";
        return;
    }

    try {
        const res = await fetch("https://dummyjson.com/products");
        if (!res.ok) {
            throw new Error("Error en la petición");
        }
        const data = await res.json();
        const preciosGuardados =
            JSON.parse(localStorage.getItem("preciosProductos")) || {};
        for (const producto of data.products) {
            if (preciosGuardados[producto.id] !== undefined) {
                producto.price = preciosGuardados[producto.id];
            }
        }

        contenedor.innerHTML = data.products.map(element => `
            <div class="col">
                <div class="card h-100 shadow border-secondary"
                     style="background-color: #1a1a1a;">

                    <img src="${element.thumbnail}"
                         class="card-img-top p-2"
                         alt="${element.title}"
                         style="height: 150px; object-fit: contain;">

                    <div class="card-body d-flex flex-column">

                        <h5 class="card-title text-light">
                            ${element.title}
                        </h5>

                        <h6 class="text-primary fw-bold"
                            id="precio${element.id}">
                            $ ${element.price}
                        </h6>

                        <div class="mb-3">
                            <span class="badge bg-secondary">
                                ${element.category}
                            </span>
                        </div>

                        <button class="btn mt-auto"
                                id="boton${element.id}">
                        </button>

                    </div>
                </div>
            </div>
        `).join("");

        // Asignar acciones a los botones
        for (const element of data.products) {
            const boton = document.getElementById(`boton${element.id}`);
            if (rol === "Administrador") {
                boton.textContent = "Cambiar precio";
                boton.classList.add("btn-danger");

                boton.addEventListener("click", () => {
                    accionDinamica(1, element);
                });
            } else if (rol === "Cliente") {
                boton.textContent = "Agregar al carrito";
                boton.classList.add("btn-primary");

                boton.addEventListener("click", () => {
                    accionDinamica(2, element);
                });
            }
        }

    } catch (error) {
        mensaje.textContent = "Error al encontrar productos.";
        console.error(error);
    }

    // Evento del carrito
    const botonCarrito = document.getElementById("carrito");

    if (botonCarrito) {
        botonCarrito.addEventListener("click", (e) => {
            e.preventDefault();
            window.location.href = "carrito.html";
        });
    }

});


// Cerrar sesión
function cerraSesion() {
    sessionStorage.removeItem("sesionActiva");
    window.location.href = "index.html";
}


// Acciones dependiendo del rol
function accionDinamica(accion, producto) {

    // ADMINISTRADOR: cambiar precio
    if (accion === 1) {

        let nuevoPrecio = prompt("Nuevo precio", producto.price);

        if (nuevoPrecio === null || nuevoPrecio.trim() === "") {
            return;
        }

        nuevoPrecio = Number(nuevoPrecio);

        if (isNaN(nuevoPrecio) || nuevoPrecio <= 0) {
            alert("Ingresa un precio válido");
            return;
        }

        // Actualizar el objeto del producto
        producto.price = nuevoPrecio;

        // Actualizar el precio visualmente
        const precioElemento =
            document.getElementById(`precio${producto.id}`);

        precioElemento.textContent = `$ ${producto.price}`;

        // Guardar el precio en localStorage
        const preciosGuardados =
            JSON.parse(localStorage.getItem("preciosProductos")) || {};

        preciosGuardados[producto.id] = nuevoPrecio;

        localStorage.setItem(
            "preciosProductos",
            JSON.stringify(preciosGuardados)
        );

        alert("Precio actualizado correctamente");

    }

    // CLIENTE: agregar al carrito
    else if (accion === 2) {

        setElement(producto);

        alert("Producto agregado al carrito");
    }
}


// Agregar producto al carrito
function setElement(producto) {

    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

    // Comprobar si el producto ya existe
    const existente = carrito.find(element => element.id === producto.id);

    if (existente) {

        // Aumentar cantidad
        existente.cantidad++;

    } else {

        // Agregar producto nuevo
        carrito.push({
            id: producto.id,
            title: producto.title,
            price: producto.price,
            thumbnail: producto.thumbnail,
            cantidad: 1
        });
    }

    // Guardar carrito actualizado
    localStorage.setItem("carrito", JSON.stringify(carrito));
}
