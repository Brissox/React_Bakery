import React from "react";

function edit_perfil() {
  return (
    <main class="flex-grow-1 d-flex align-items-center justify-content-center py-5">

        <div class="card shadow-sm p-4" style="width: 100%; max-width: 500px;">

            <h2 class="text-center mb-4"><i class="bi-person-circle"></i> Editar Perfil</h2>

         
            <form id="formEditarPerfil">

           
                <div class="mb-3 input-group">
                    <span class="input-group-text"><i class="bi bi-person"></i></span>
                    <input type="text" class="form-control" id="usuario" placeholder="Nombre de usuario"
                        pattern="[A-Za-z][A-Za-z0-9\-]*" minlength="3" maxlength="30" required/>
                </div>

         
                <div class="mb-3 input-group">
                    <span class="input-group-text"><i class="bi bi-envelope"></i></span>
                    <input type="email" class="form-control" id="correo" placeholder="Correo electrónico" required/>
                </div>

     
                <div class="mb-3 input-group">
                    <span class="input-group-text"><i class="bi bi-lock"></i></span>
                    <input type="password" class="form-control" id="contrasenaActual" placeholder="Contraseña actual"
                        required/>
                </div>

              
                <div class="mb-3 input-group">
                    <span class="input-group-text"><i class="bi bi-key"></i></span>
                    <input type="password" class="form-control" id="nuevaContrasena" placeholder="Nueva contraseña"
                        minlength="6" pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{6,}"/>
                </div>

              
                <div class="mb-4 input-group">
                    <span class="input-group-text"><i class="bi bi-check2-square"></i></span>
                    <input type="password" class="form-control" id="confirmarNuevaContrasena"
                        placeholder="Confirmar nueva contraseña" minlength="6"/>
                </div>

                
                <div class="d-grid">
                    <button type="submit" class="btn btn-color btn-lg">Guardar Cambios</button>
                </div>

            </form>

        </div>
    </main>



) }