import React from "react";

function comnunidad() {
  return (

    <main class="h-[100dvh] grid grid-rows-[auto_1fr_auto]">
   
    <div class="w-100 hero-section d-flex justify-content-center align-items-start pt-5"
        style="background: url('assets/img/fondo/bakerysimpleinside.jpg') center/cover no-repeat">

        <div class="col-md-8 col-lg-6 bg-dark bg-opacity-50 p-5 rounded text-center text-white ">
            <h1 class="mb-4 display-4 fw-bold  ">
                Bienvenido a la Baker Community
            </h1>
            <p class="mb-4 lead">
                Aqui podras encontrar todo lo necesaro para aprender y comunicarte con estudiantes y profesionales del
                area de Gastronomía(pasteleria).
            </p>
            <div class="d-grid gap-3 col-10 mx-auto mt-4">
                <a href="https://butternutbakeryblog.com/" class="btn btn-color btn-lg fw-bold blog-btn">Bakery Blog</a>
                <a href="https://www.duoc.cl/noticias/" class="btn btn-color btn-lg fw-bold noticias-btn">Noticias</a>
                <a href="consejosDUOC.html" class="btn btn-color btn-lg fw-bold consejos-btn">Consejos Estudiantes DUOC</a>
                <a href="https://www.recetasnestle.cl/categorias/pasteleria-chilena"
                    class="btn btn-color btn-lg fw-bold recetas-btn">Recetas</a>
            </div>
            <div class="comentarios-container mt-5 col-md-10 mx-auto">
                <h3 class="text-center mb-3 fw-bold">Déjanos tu consulta o comentario</h3>
                <form>
                    <div class="mb-3">
                        <textarea class="form-control comentario-textarea" rows="4"
                            placeholder="Escribe tu mensaje aquí..."></textarea>
                    </div>
                    <div class="text-center">
                        <button type="submit" class="btn btn-color enviar-btn">Enviar</button>
                    </div>
                </form>
            </div>
        </div>
    </div>
   </main>

   ) }