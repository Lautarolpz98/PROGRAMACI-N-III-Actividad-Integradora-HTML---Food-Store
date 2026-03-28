const item_producto = document.getElementById("contenedor-productos");
const categoriasList = document.getElementById("lista-categorias");


function cargarCategorias() {
    categorias.forEach(categoria => {
        const li = document.createElement("li");
        const link = document.createElement("a");
        link.textContent = categoria;
        link.href = "#";
        li.appendChild(link);
        categoriasList.appendChild(li);
    });
}
cargarCategorias();

function cargarProductos() {
    const contenedor = document.getElementById("contenedor-productos");
    contenedor.innerHTML = ""; // 🔥 evita duplicados

    productos.forEach(producto => {
        const article = document.createElement("article");
        article.classList.add("card-producto");

        article.innerHTML = `
            <img src="${producto.imagen}" alt="${producto.nombre}">
            
            <div class="card-body">
                <h3>${producto.nombre}</h3>
                <p>${producto.descripcion}</p>
                <p class="precio">$${producto.precio.toFixed(2)}</p>

                <div class="botones">
                    <button class="btn-detalles">Ver Detalles</button>
                    <button class="btn-agregar">Agregar</button>
                </div>
            </div>
        `;

        // 🔥 eventos
        const btnAgregar = article.querySelector(".btn-agregar");

        btnAgregar.addEventListener("click", () => {
            alert(`Agregaste ${producto.nombre} al carrito 🛒`);
        });

        contenedor.appendChild(article);
    });
}
cargarProductos();