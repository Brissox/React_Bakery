import React from "react";
import { Link } from "react-router-dom";

function Main() {
  return (
    <main className="h-[100dvh] grid grid-rows-[auto_1fr_auto]">
      {/* Hero / Inicio de página */}
      <div
        className="w-100 hero-section"
        style={{
          background:
            "url('assets/img/fondo/bakerysimpleinside.jpg') center/cover no-repeat",
          height: "100vh",
        }}
      >
        <div className="position-relative d-flex flex-column justify-content-center align-items-center h-100">
          <div className="col-md-8 col-lg-6 bg-dark bg-opacity-50 p-5 rounded">
            <h1 className="mb-4 display-4 fw-bold text-white text-center">
              Mil sabores en un solo lugar
            </h1>
            <p className="mb-4 text-white text-center">
              Disfruta de pasteles, tortas y panes recién horneados, elaborados
              con ingredientes frescos y mucho amor. Haz tu pedido online y
              recíbelo en la comodidad de tu hogar
            </p>
            <div className="text-center">
              <Link to="/registrar" className="btn btn-color btn-lg">
                Registrarse
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Sección productos y reseñas */}
      <div className="container my-5">
        {/* Productos más vendidos */}
        <h2 className="text-center mb-4">Productos más vendidos</h2>
        <section>
          <div className="container py-5">
            <div className="row">
              {/* Producto 1 */}
              <div className="col-md-12 col-lg-4 mb-4 mb-lg-0">
                <div className="card">
                  <img
                    src="assets/img/productos/pasteles/cuadrada-chocolate.jpg"
                    className="card-img-top"
                    alt="Torta cuadrada de Chocolate"
                  />
                  <div className="card-body">
                    <div className="d-flex justify-content-between">
                      <p className="small">
                        <a
                          href="catalogoProductos.html?categoria=Tortas Cuadradas"
                          className="text-muted"
                        >
                          Tortas cuadradas
                        </a>
                      </p>
                      <p className="small text-danger">
                        <s>$90.000CLP</s>
                      </p>
                    </div>

                    <div className="d-flex justify-content-between mb-3">
                      <h5 className="mb-0">Torta cuadrada de Chocolate</h5>
                      <h5 className="text-dark mb-0">$45.000CLP</h5>
                    </div>
                  </div>
                </div>
              </div>

              {/* Producto 2 */}
              <div className="col-md-12 col-lg-4 mb-4 mb-lg-0">
                <div className="card">
                  <img
                    src="assets/img/productos/pasteles/circular-vainilla.jpg"
                    className="card-img-top"
                    alt="Torta circular de vainilla"
                  />
                  <div className="card-body">
                    <div className="d-flex justify-content-between">
                      <p className="small">
                        <a
                          href="catalogoProductos.html?categoria=Tortas Circulares"
                          className="text-muted"
                        >
                          Tortas circulares
                        </a>
                      </p>
                      <p className="small text-danger">
                        <s>$85.000CLP</s>
                      </p>
                    </div>

                    <div className="d-flex justify-content-between mb-3">
                      <h5 className="mb-0">Torta circular de vainilla</h5>
                      <h5 className="text-dark mb-0">$40.000CLP</h5>
                    </div>
                  </div>
                </div>
              </div>

              {/* Producto 3 */}
              <div className="col-md-12 col-lg-4 mb-4 mb-lg-0">
                <div className="card">
                  <img
                    src="assets/img/productos/pasteles/tiramisu-clasico.jpg"
                    className="card-img-top"
                    alt="Tiramisú clásico"
                  />
                  <div className="card-body">
                    <div className="d-flex justify-content-between">
                      <p className="small">
                        <a
                          href="catalogoProductos.html?categoria=Postres Individuales"
                          className="text-muted"
                        >
                          Postres individuales
                        </a>
                      </p>
                      <p className="small text-danger">
                        <s>$10.000CLP</s>
                      </p>
                    </div>

                    <div className="d-flex justify-content-between mb-3">
                      <h5 className="mb-0">Tiramisú clásico</h5>
                      <h5 className="text-dark mb-0">$5.500CLP</h5>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Reseñas de clientes */}
        <h2 className="text-center mb-4">Reseñas de clientes</h2>
        <div className="d-flex flex-column gap-3">
          <div className="card shadow-sm">
            <div className="card-body">
              <p className="card-text">
                "Excelente calidad y muy buen servicio. Recomendado 100%."
              </p>
              <h6 className="fw-bold">- Juan Pérez</h6>
            </div>
          </div>
          <div className="card shadow-sm">
            <div className="card-body">
              <p className="card-text">"Llegó rápido y superó mis expectativas."</p>
              <h6 className="fw-bold">- María González</h6>
            </div>
          </div>
          <div className="card shadow-sm">
            <div className="card-body">
              <p className="card-text">
                "El mejor producto que he comprado, sin dudas volveré a comprar."
              </p>
              <h6 className="fw-bold">- Pedro Ramírez</h6>
            </div>
          </div>
        </div>
      </div>

      <br />
    </main>
  );
}

export default Main;
