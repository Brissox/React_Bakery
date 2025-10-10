import React from "react"

function productos(){ 
const productos = [
     {
    nombre: "Torta Cuadrada de Chocolate",
    precio: 45000,
    descripcion: "Deliciosa torta de chocolate con capas de ganache y un toque de avellanas. Personalizable con mensajes especiales.",
    categoria: "Tortas Cuadradas",
    imagen: "assets/img/productos/torta_cuadrada_choc.jpg"
  },
  {
    nombre: "Torta Cuadrada de Frutas",
    precio: 50000,
    descripcion: "Una mezcla de frutas frescas y crema chantilly sobre un suave bizcocho de vainilla, ideal para celebraciones.",
    categoria: "Tortas Cuadradas",
    imagen: "assets/img/productos/torta_frutas.jpg"
  },
  {
    nombre: "Torta Circular de Vainilla",
    precio: 40000,
    descripcion: "Bizcocho de vainilla clásico relleno con crema pastelera y cubierto con un glaseado dulce, perfecto para cualquier ocasión.",
    categoria: "Tortas Circulares",
    imagen: "assets/img/productos/Bizcocho-vainilla-2024.png"
  },
  {
    nombre: "Torta Circular de Manjar",
    precio: 42000,
    descripcion: "Torta tradicional chilena con manjar y nueces, un deleite para los amantes de los sabores dulces y clásicos.",
    categoria: "Tortas Circulares",
    imagen: "assets/img/productos/bizcocho-nuez-2024.png"
  },
  {
    nombre: "Mousse de Chocolate",
    precio: 5000,
    descripcion: "Postre individual cremoso y suave, hecho con chocolate de alta calidad, ideal para los amantes del chocolate.",
    categoria: "Postres Individuales",
    imagen: "assets/img/productos/mousse-de-chocolate.jpg"
  },
  {
    nombre: "Tiramisú Clásico",
    precio: 5500,
    descripcion: "Un postre italiano individual con capas de café, mascarpone y cacao, perfecto para finalizar cualquier comida.",
    categoria: "Postres Individuales",
    imagen: "assets/img/productos/Tiramis-en-frascos.jpg"
  },
  {
    nombre: "Torta Sin Azúcar de Naranja",
    precio: 48000,
    descripcion: "Torta ligera y deliciosa, endulzada naturalmente, ideal para quienes buscan opciones más saludables.",
    categoria: "Productos Sin Azúcar",
    imagen: "assets/img/productos/Panqueque-naranja.jpg"
  },
  {
    nombre: "Cheesecake Sin Azúcar",
    precio: 47000,
    descripcion: "Suave y cremoso, este cheesecake es una opción perfecta para disfrutar sin culpa.",
    categoria: "Productos Sin Azúcar",
    imagen: "assets/img/productos/Cheesecake frutos del bosque.jpg"
  },
  {
    nombre: "Empanada de Manzana",
    precio: 3000,
    descripcion: "Pastelería tradicional rellena de manzanas especiadas, perfecta para un dulce desayuno o merienda.",
    categoria: "Pastelería Tradicional",
    imagen: "assets/img/productos/Empanadillas-de-manzana.jpg"
  },
  {
    nombre: "Tarta de Santiago",
    precio: 6000,
    descripcion: "Tradicional tarta española hecha con almendras, azúcar, y huevos, una delicia para los amantes de los postres clásicos.",
    categoria: "Pastelería Tradicional",
    imagen: "assets/img/productos/tarta-santiago.jpg"
  },
  {
    nombre: "Brownie Sin Gluten",
    precio: 4000,
    descripcion: "Rico y denso, este brownie es perfecto para quienes necesitan evitar el gluten sin sacrificar el sabor.",
    categoria: "Productos Sin Gluten",
    imagen: "assets/img/productos/brownie.jpg"
  },
  {
    nombre: "Pan Sin Gluten",
    precio: 3500,
    descripcion: "Suave y esponjoso, ideal para sándwiches o para acompañar cualquier comida.",
    categoria: "Productos Sin Gluten",
    imagen: "assets/img/productos/pan-de-molde-sin-gluten-casero.jpg"
  },
  {
    nombre: "Torta Vegana de Chocolate",
    precio: 50000,
    descripcion: "Torta de chocolate húmeda y deliciosa, hecha sin productos de origen animal, perfecta para veganos.",
    categoria: "Productos Vegana",
    imagen: "assets/img/productos/Marmolada-2024-600x600.png"
  },
  {
    nombre: "Galletas Veganas de Avena",
    precio: 4500,
    descripcion: "Crujientes y sabrosas, estas galletas son una excelente opción para un snack saludable y vegano.",
    categoria: "Productos Vegana",
    imagen: "assets/img/productos/galletas-de-avena-veganas.jpg"
  },
  {
    nombre: "Torta Especial de Cumpleaños 1",
    precio: 55000,
    descripcion: "Diseñada especialmente para celebraciones, personalizable con decoraciones y mensajes únicos.",
    categoria: "Tortas Especiales",
    imagen: "assets/img/productos/cu1.jpg"
  },
  {
    nombre: "Torta Especial de Cumpleaños 2",
    precio: 55000,
    descripcion: "Diseñada especialmente para celebraciones, personalizable con decoraciones y mensajes únicos.",
    categoria: "Tortas Especiales",
    imagen: "assets/img/productos/cu2.jpg"
  },
  {
    nombre: "Torta Especial de Cumpleaños 3",
    precio: 55000,
    descripcion: "Diseñada especialmente para celebraciones, personalizable con decoraciones y mensajes únicos.",
    categoria: "Tortas Especiales",
    imagen: "assets/img/productos/cu3.jpg"
  },
  {
    nombre: "Torta Especial de Cumpleaños 4",
    precio: 55000,
    descripcion: "Diseñada especialmente para celebraciones, personalizable con decoraciones y mensajes únicos.",
    categoria: "Tortas Especiales",
    imagen: "assets/img/productos/cu4.jpg"
  },
  {
    nombre: "Torta Especial de Cumpleaños 5",
    precio: 55000,
    descripcion: "Diseñada especialmente para celebraciones, personalizable con decoraciones y mensajes únicos.",
    categoria: "Tortas Especiales",
    imagen: "assets/img/productos/cu5.jpg"
  },
  {
    nombre: "Torta Especial de Cumpleaños 6",
    precio: 55000,
    descripcion: "Diseñada especialmente para celebraciones, personalizable con decoraciones y mensajes únicos.",
    categoria: "Tortas Especiales",
    imagen: "assets/img/productos/cu10.jpeg"
  },
  {
    nombre: "Torta Especial de Cumpleaños 7",
    precio: 55000,
    descripcion: "Diseñada especialmente para celebraciones, personalizable con decoraciones y mensajes únicos.",
    categoria: "Tortas Especiales",
    imagen: "assets/img/productos/cu7.jpg"
  },
   {
    nombre: "Torta Especial de Cumpleaños 8",
    precio: 55000,
    descripcion: "Diseñada especialmente para celebraciones, personalizable con decoraciones y mensajes únicos.",
    categoria: "Tortas Especiales",
    imagen: "assets/img/productos/cu8.jpg"
  },
   {
    nombre: "Torta Especial de Cumpleaños 9",
    precio: 55000,
    descripcion: "Diseñada especialmente para celebraciones, personalizable con decoraciones y mensajes únicos.",
    categoria: "Tortas Especiales",
    imagen: "assets/img/productos/cu9.png"
  },
  {
    nombre: "Torta Especial de Boda 1",
    precio: 60000,
    descripcion: "Elegante y deliciosa, esta torta está diseñada para ser el centro de atención en cualquier boda.",
    categoria: "Tortas Especiales",
    imagen: "assets/img/productos/torta_novio1.jpg"
  },
   {
    nombre: "Torta Especial de Boda 2",
    precio: 60000,
    descripcion: "Elegante y deliciosa, esta torta está diseñada para ser el centro de atención en cualquier boda.",
    categoria: "Tortas Especiales",
    imagen: "assets/img/productos/torta_novios3.jpg"
  },

];
  return (
    <div>
      <div
        id="carouselExampleAutoplaying"
        className="carousel slide"
        data-bs-ride="carousel"
        data-bs-interval="10000"
      >
        <div className="carousel-inner">
          <div className="carousel-item active">
            <img
              className="imgCarrusel rounded mx-auto d-block img-fluid"
              src={"pasteleracherry"}
              alt="..."
            />
          </div>
          <div className="carousel-item">
            <img
              className="imgCarrusel rounded mx-auto d-block img-fluid"
              src={"pastelero"}
              alt="..."
            />
          </div>
          <div className="carousel-item">
            <img
              className="imgCarrusel rounded mx-auto d-block img-fluid"
              src={"pistacho"}
              alt="..."
            />
          </div>
        </div>
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#carouselExampleAutoplaying"
          data-bs-slide="prev"
        >
          <span
            className="carousel-control-prev-icon"
            aria-hidden="true"
          ></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#carouselExampleAutoplaying"
          data-bs-slide="next"
        >
          <span
            className="carousel-control-next-icon"
            aria-hidden="true"
          ></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>

      <div className="container-fluid">
        <div className="row">
          <main className="col-md-9 ms-sm-auto col-lg-10 px-md-4">
            <h1 className="pastel-navbar">Nuestros Productos</h1>
            <div className="container-fluid">
              <div className="row">
                {productos.map((prod) => (
                  <div className="col-12 col-sm-6 col-md-4 mb-4" key={prod.id}>
                    {/* col-12 col-sm-6 col-md-4 → En móviles (col-12): ocupa todo el ancho.
                    En tablets (col-sm-6): ocupa la mitad (2 por fila). En escritorio
                    (col-md-4): ocupa 1/3 (3 por fila). mb-4 → da un margen inferior
                    para separar las filas. h-100 → hace que todas las cards de una fila
                    tengan la misma altura. */}
                    <div className="card h-100" data-testid="producto">
                      <img
                        className="card-img-top"
                        src={prod.imagen}
                        alt={prod.titulo}
                      />
                      <div className="card-body">
                        <h5 className="card-title">{prod.titulo}</h5>
                        <p className="card-text">Valor: {prod.precio}</p>
                        <button className="btn btn-primary" type="button">
                          Añadir
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

export default productos;