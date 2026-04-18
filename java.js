const formulario = document.getElementById("registroForm");
const botonMostrar = document.getElementById("mostrarDatos");
const listaRegistros = document.getElementById("listaRegistros");
const estado = document.getElementById("estado");
const registros = [];

function esNumero(valor) {
  return /^[0-9]+$/.test(valor.trim());
}

function mostrarRegistros() {
  if (registros.length === 0) {
    listaRegistros.innerHTML = '<p class="empty">Todavía no hay registros guardados.</p>';
    return;
  }

  listaRegistros.innerHTML = registros
    .map((registro, index) => `
      <div class="registro">
        <p><strong>Registro ${index + 1}</strong></p>
        <p><strong>Nombres:</strong> ${registro.nombres}</p>
        <p><strong>Edad:</strong> ${registro.edad}</p>
        <p><strong>Correo:</strong> ${registro.correo}</p>
        <p><strong>Profesión:</strong> ${registro.profesion}</p>
        <p><strong>Teléfono:</strong> ${registro.telefono}</p>
      </div>
    `)
    .join("");
}

formulario.addEventListener("submit", function (event) {
  event.preventDefault();

  const nombres = document.getElementById("nombres").value.trim();
  const edad = document.getElementById("edad").value.trim();
  const correo = document.getElementById("correo").value.trim();
  const profesion = document.getElementById("profesion").value.trim();
  const telefono = document.getElementById("telefono").value.trim();

  if (!nombres || !edad || !correo || !profesion || !telefono) {
    estado.textContent = "Todos los campos son obligatorios.";
    estado.className = "status error";
    return;
  }

  if (!correo.includes("@")) {
    alert("correo invalido");
    estado.textContent = "El correo debe contener @.";
    estado.className = "status error";
    return;
  }

  if (!esNumero(edad)) {
    estado.textContent = "La edad debe ser numérica.";
    estado.className = "status error";
    return;
  }

  if (!esNumero(telefono)) {
    estado.textContent = "El número telefónico debe ser numérico.";
    estado.className = "status error";
    return;
  }

  registros.push({
    nombres,
    edad,
    correo,
    profesion,
    telefono
  });

  estado.textContent = "Usuario registrado correctamente.";
  estado.className = "status";
  formulario.reset();
});

botonMostrar.addEventListener("click", mostrarRegistros);