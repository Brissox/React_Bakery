// src/components/Header.js
import React from "react";

function Header() {
  const logueado = localStorage.getItem("logueado") === "true";
  const user = localStorage.getItem("usuario");

  return (
    <nav className="navbar navbar-expand-lg shadow-sm position-relative">
      <div className="container-fluid">
        {/* Marca */}
        <a className="navbar-brand" href="lander.html">
          <img src="assets/img/icons/logoPNG2.png" alt="Logo" height="80" />
        </a>

        {/* Botón hamburguesa */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
          aria-controls="navbarContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Contenido colapsable */}
        <div className="collapse navbar-collapse" id="navbarContent">
          {/* Menú central */}
          <ul className="navbar-nav mb-2 mb-lg-0 central-menu">
            <li className="nav-item">
              <a className="nav-link" href="lander.html">
                Inicio
              </a>
            </li>

            <li className="nav-item dropdown">
              <a className="nav-link dropdown-toggle" href="categoria.html" role="button">
                Catálogo
              </a>
              <ul className="dropdown-menu">
                <li><a className="dropdown-item" href="catalogoProductos.html">Todos los productos</a></li>
                <li><hr className="dropdown-divider" /></li>
                <li><a className="dropdown-item" href="catalogoProductos.html?categoria=Tortas Cuadradas">Tortas Cuadradas</a></li>
                <li><a className="dropdown-item" href="catalogoProductos.html?categoria=Tortas Circulares">Tortas Circulares</a></li>
                <li><a className="dropdown-item" href="catalogoProductos.html?categoria=Postres Individuales">Postres Individuales</a></li>
                <li><a className="dropdown-item" href="catalogoProductos.html?categoria=Productos Sin Azúcar">Productos Sin Azúcar</a></li>
                <li><a className="dropdown-item" href="catalogoProductos.html?categoria=Pastelería Tradicional">Pastelería Tradicional</a></li>
                <li><a className="dropdown-item" href="catalogoProductos.html?categoria=Productos Sin Gluten">Productos Sin Gluten</a></li>
                <li><a className="dropdown-item" href="catalogoProductos.html?categoria=Productos Vegana">Productos Veganos</a></li>
                <li><a className="dropdown-item" href="catalogoProductos.html?categoria=Tortas Especiales">Tortas Especiales</a></li>
              </ul>
            </li>

            <li className="nav-item dropdown">
              <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown">
                Sobre Nosotros
              </a>
              <ul className="dropdown-menu">
                <li><a className="dropdown-item" href="nuestra-historia.html">Nuestra Historia</a></li>
                <li><a className="dropdown-item" href="quienes_somos.html">Equipo</a></li>
                <li><a className="dropdown-item" href="procesos.html">Procesos</a></li>
              </ul>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="comunidad.html">Comunidad</a>
            </li>
          </ul>

          {/* Menú derecho */}
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
            {!logueado && (
              <>
                <li className="nav-item">
                  <a className="nav-link" href="login.html">Login</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="register.html">Registrarse</a>
                </li>
              </>
            )}

            {logueado && (
              <>
                <li className="nav-item">
                  <a className="nav-link" href="#" id="btnLogout">Logout {user}</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="editar-perfil.html">Editar Perfil</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link position-relative" href="carrito.html">
                    <i className="bi bi-cart3" style={{ fontSize: "1.5rem" }}></i>
                  </a>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Header;
