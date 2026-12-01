// Función para mostrar u ocultar la contraseña
function verContrasena() {
  var campo = document.getElementById("contrasena");
  var boton = document.getElementById("boton-ver-clave");

  if (campo.type === "password") {
    campo.type = "text";
    boton.textContent = "🙈";
  } else {
    campo.type = "password";
    boton.textContent = "👁";
  }
}

// Función para validar e ir al panel
function ingresarSistema(evento) {
  evento.preventDefault();

  var usuario = document.getElementById("usuario").value;
  var mensaje = document.getElementById("mensaje-estado");

  if (usuario !== "") {
    mensaje.textContent = "Bienvenido " + usuario + ", entrando...";
    window.location.href = "dashboard.html";
  }
}

// Conectar los eventos cuando carga la página
document.getElementById("boton-ver-clave").onclick = verContrasena;
document.getElementById("formulario-acceso").onsubmit = ingresarSistema;