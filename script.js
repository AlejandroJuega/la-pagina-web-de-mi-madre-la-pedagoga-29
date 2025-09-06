function reservarClase(horario) {
  document.getElementById("clase-seleccionada").value = horario;
  document.getElementById("formulario-reserva").style.display = "flex";
}

function cerrarFormulario() {
  document.getElementById("formulario-reserva").style.display = "none";
}

function copiarTelefono() {
  const telefono = document.getElementById("telefono").innerText;
  navigator.clipboard.writeText(telefono).then(() => {
    alert("Número copiado: " + telefono);
  });
}
