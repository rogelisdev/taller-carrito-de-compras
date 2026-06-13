let productoCarrito = []

const listaCarrito = document.querySelector("#lista-carrito")
const totalCarrito = document.querySelector("#total-carrito")
const inputBusqueda = document.querySelector("#input-busqueda")
const sinResultados = document.querySelector("#sin-resultados")

function formatearPrecio(precio) {
    return precio.toLocaleString("es-CO")
}

function renderCarrito() {
    let html = ""

    for (const producto of productoCarrito) {
        html += `
        <li>
            <div>
                <strong>${producto.nombre}</strong>
                <span class="precio-cantidad">$${formatearPrecio(producto.precio)} x ${producto.cantidad}</span>
            </div>
            <div class="acciones-item">
                <button class="btn-restar" data-nombre="${producto.nombre}">-</button>
                <button class="btn-eliminar" data-nombre="${producto.nombre}">Eliminar</button>
            </div>
        </li>`
    }

    const total = productoCarrito.reduce((acc, prod) => acc + (prod.precio * prod.cantidad), 0)
    listaCarrito.innerHTML = html
    totalCarrito.textContent = `Total: $${formatearPrecio(total)}`
}

document.addEventListener("click", function (event) {
    if (event.target.closest(".btn-agregar")) {
        const btn = event.target.closest(".btn-agregar")
        const nombre = btn.dataset.nombre
        const precio = Number(btn.dataset.precio)
        const existente = productoCarrito.find(p => p.nombre === nombre)
        if (existente) {
            existente.cantidad++
        } else {
            productoCarrito.push({ nombre, precio, cantidad: 1 })
        }
        renderCarrito()
        return
    }

    if (event.target.closest(".btn-eliminar")) {
        const nombre = event.target.closest(".btn-eliminar").dataset.nombre
        productoCarrito = productoCarrito.filter(p => p.nombre !== nombre)
        renderCarrito()
        return
    }

    if (event.target.closest(".btn-restar")) {
        const nombre = event.target.closest(".btn-restar").dataset.nombre
        const producto = productoCarrito.find(p => p.nombre === nombre)
        if (producto) {
            producto.cantidad--
            if (producto.cantidad <= 0) {
                productoCarrito = productoCarrito.filter(p => p.nombre !== nombre)
            }
        }
        renderCarrito()
        return
    }

    if (event.target.id === "vaciar-carrito") {
        productoCarrito = []
        renderCarrito()
        return
    }

    if (event.target.id === "btn-busqueda") {
        buscarProducto()
        return
    }
})

inputBusqueda.addEventListener("input", function () {
    buscarProducto()
})

function buscarProducto() {
    const termino = inputBusqueda.value.trim().toLowerCase()
    const tarjetas = document.querySelectorAll(".tarjeta-producto")
    let hayResultados = false

    tarjetas.forEach(tarjeta => {
        const nombre = tarjeta.dataset.nombre.toLowerCase()
        if (nombre.includes(termino)) {
            tarjeta.classList.remove("oculto")
            hayResultados = true
        } else {
            tarjeta.classList.add("oculto")
        }
    })

    sinResultados.classList.toggle("oculto", hayResultados)
}