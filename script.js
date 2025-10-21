// Cargar la información del televisor dentro de un array llamado productos
const productos = [
    {
        nombre: 'the friends"',
        descripcion: 'Televisor de 50 pulgadas con resolución 4K.',
        precio: 599.99,
        imagen: 'IMG1.jpg'
    },
    {
        nombre: 'the friends"',
        descripcion: 'Teléfono de última generación con cámara de alta resolución.',
        precio: 899.99,
        imagen: 'IMG2.jpg'
    },
    {
        nombre: 'the friends"',
        descripcion: 'Portátil ligero y potente, ideal para trabajo y estudio.',
        precio: 1200.00,
        imagen: 'IMG3.jpg'
    },
    {
        nombre: 'the friends"',
        descripcion: 'Sonido de alta fidelidad y batería de larga duración.',
        precio: 149.99,
        imagen: 'IMG5.jpg'
    }
];

const catalogo = document.getElementById('catalogo');

function crearTarjetaProducto(producto) {
    const card = document.createElement('div');
    card.className = 'producto-card';

    const imagen = document.createElement('img');
    imagen.src = producto.imagen;
    imagen.alt = producto.nombre;

    const titulo = document.createElement('h2');
    titulo.textContent = producto.nombre;

    const descripcion = document.createElement('p');
    descripcion.textContent = producto.descripcion;

    const precio = document.createElement('span');
    precio.className = 'precio';
    precio.textContent = `$${producto.precio.toFixed(2)}`;

    const boton = document.createElement('button');
    boton.className = 'btn-comprar';
    boton.textContent = 'Comprar';

    card.appendChild(imagen);
    card.appendChild(titulo);
    card.appendChild(descripcion);
    card.appendChild(precio);
    card.appendChild(boton);

    return card;
}

function renderizarCatalogo() {
    productos.forEach(producto => {
        const tarjeta = crearTarjetaProducto(producto);
        catalogo.appendChild(tarjeta);
    });
}

window.onload = renderizarCatalogo;
