// Función auxiliar para actualizar el texto del contador
function sumarContador(idContador, total, palabraSingular, palabraPlural) {
  var contador = document.getElementById(idContador);
  if (total === 1) {
    contador.textContent = total + " " + palabraSingular;
  } else {
    contador.textContent = total + " " + palabraPlural;
  }
}

// 1. Conductores
var formConductor = document.getElementById("formulario-conductor");
if (formConductor) {
  formConductor.onsubmit = function (evento) {
    evento.preventDefault();

    var nombre = document.getElementById("nombre-conductor").value;
    var licencia = document.getElementById("licencia-conductor").value;
    var telefono = document.getElementById("telefono-conductor").value;
    var tabla = document.getElementById("cuerpo-tabla-conductores");
    var nuevoId = tabla.rows.length + 1;

    tabla.innerHTML +=
      "<tr>" +
        "<td>" + nuevoId + "</td>" +
        "<td>" + nombre + "</td>" +
        "<td>" + licencia + "</td>" +
        "<td>" + telefono + "</td>" +
      "</tr>";

    sumarContador("contador-conductores", nuevoId, "conductor", "conductores");
    formConductor.reset();
  };
}

// 2. Estudiantes
var formEstudiante = document.getElementById("formulario-estudiante");
if (formEstudiante) {
  formEstudiante.onsubmit = function (evento) {
    evento.preventDefault();

    var nombre = document.getElementById("nombre-estudiante").value;
    var grado = document.getElementById("grado-estudiante").value;
    var parada = document.getElementById("parada-estudiante").value;
    var tabla = document.getElementById("cuerpo-tabla-estudiantes");
    var nuevoId = tabla.rows.length + 1;

    tabla.innerHTML +=
      "<tr>" +
        "<td>" + nuevoId + "</td>" +
        "<td>" + nombre + "</td>" +
        "<td>" + grado + "</td>" +
        "<td>" + parada + "</td>" +
      "</tr>";

    sumarContador("contador-estudiantes", nuevoId, "estudiante", "estudiantes");
    formEstudiante.reset();
  };
}

// 3. Paradas
var formParada = document.getElementById("formulario-parada");
if (formParada) {
  formParada.onsubmit = function (evento) {
    evento.preventDefault();

    var nombre = document.getElementById("nombre-parada").value;
    var latitud = document.getElementById("latitud-parada").value;
    var longitud = document.getElementById("longitud-parada").value;
    var tabla = document.getElementById("cuerpo-tabla-paradas");
    var nuevoId = tabla.rows.length + 1;

    tabla.innerHTML +=
      "<tr>" +
        "<td>" + nuevoId + "</td>" +
        "<td>" + nombre + "</td>" +
        "<td>" + latitud + "</td>" +
        "<td>" + longitud + "</td>" +
      "</tr>";

    sumarContador("contador-paradas", nuevoId, "parada", "paradas");
    formParada.reset();
  };
}

// 4. Ruta Paradas
var formRutaParada = document.getElementById("formulario-ruta-parada");
if (formRutaParada) {
  formRutaParada.onsubmit = function (evento) {
    evento.preventDefault();

    var ruta = document.getElementById("ruta-asignada").value;
    var parada = document.getElementById("parada-asignada").value;
    var orden = document.getElementById("orden-parada").value;
    var minutos = document.getElementById("minutos-inicio").value;
    var tabla = document.getElementById("cuerpo-tabla-ruta-paradas");
    var total = tabla.rows.length + 1;

    tabla.innerHTML +=
      "<tr>" +
        "<td>" + ruta + "</td>" +
        "<td>" + parada + "</td>" +
        "<td>" + orden + "</td>" +
        "<td>" + minutos + " min</td>" +
      "</tr>";

    sumarContador("contador-ruta-paradas", total, "asignación", "asignaciones");
    formRutaParada.reset();
  };
}

// 5. Rutas
var formRuta = document.getElementById("formulario-ruta");
if (formRuta) {
  formRuta.onsubmit = function (evento) {
    evento.preventDefault();

    var nombre = document.getElementById("nombre-ruta").value;
    var turno = document.getElementById("turno-ruta").value;
    var tabla = document.getElementById("cuerpo-tabla-rutas");
    var nuevoId = tabla.rows.length + 1;

    tabla.innerHTML +=
      "<tr>" +
        "<td>" + nuevoId + "</td>" +
        "<td>" + nombre + "</td>" +
        "<td>" + turno + "</td>" +
      "</tr>";

    sumarContador("contador-rutas", nuevoId, "ruta", "rutas");
    formRuta.reset();
  };
}

// 6. Usuarios
var formUsuario = document.getElementById("formulario-usuario");
if (formUsuario) {
  formUsuario.onsubmit = function (evento) {
    evento.preventDefault();

    var usuario = document.getElementById("nombre-usuario").value;
    var conductor = document.getElementById("conductor-asignado").value;
    var activo = document.getElementById("usuario-activo").checked;
    var tabla = document.getElementById("cuerpo-tabla-usuarios");
    var nuevoId = tabla.rows.length + 1;

    var estado = activo ? "Activo" : "Inactivo";

    tabla.innerHTML +=
      "<tr>" +
        "<td>" + nuevoId + "</td>" +
        "<td>" + usuario + "</td>" +
        "<td>" + conductor + "</td>" +
        "<td>" + estado + "</td>" +
      "</tr>";

    sumarContador("contador-usuarios", nuevoId, "usuario", "usuarios");
    formUsuario.reset();
  };
}

// 7. Viajes
var formViaje = document.getElementById("formulario-viaje");
if (formViaje) {
  formViaje.onsubmit = function (evento) {
    evento.preventDefault();

    var ruta = document.getElementById("ruta-viaje").value;
    var conductor = document.getElementById("conductor-viaje").value;
    var placa = document.getElementById("placa-bus").value;
    var fecha = document.getElementById("fecha-viaje").value;
    var hora = document.getElementById("hora-salida").value;
    var retraso = document.getElementById("retraso-minutos").value;
    var tabla = document.getElementById("cuerpo-tabla-viajes");
    var nuevoId = tabla.rows.length + 1;

    tabla.innerHTML +=
      "<tr>" +
        "<td>" + nuevoId + "</td>" +
        "<td>" + ruta + "</td>" +
        "<td>" + conductor + "</td>" +
        "<td>" + placa + "</td>" +
        "<td>" + fecha + "</td>" +
        "<td>" + hora + "</td>" +
        "<td>" + retraso + "</td>" +
      "</tr>";

    sumarContador("contador-viajes", nuevoId, "viaje", "viajes");
    formViaje.reset();
  };
}