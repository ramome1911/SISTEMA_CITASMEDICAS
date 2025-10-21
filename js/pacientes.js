// js/pacientes.js
document.addEventListener("DOMContentLoaded", () => {
  const tablaPacientes = document.getElementById("tablaPacientes");
  const citas = JSON.parse(localStorage.getItem("citas")) || [];

  const resumenPacientes = {};

  // Agrupar las citas por paciente
  citas.forEach((cita) => {
    const nombre = cita.paciente;
    if (!resumenPacientes[nombre]) {
      resumenPacientes[nombre] = {
        total: 0,
        asistidas: 0,
        canceladas: 0,
        programadas: 0,
      };
    }

    resumenPacientes[nombre].total++;
    if (cita.estado === "Asistida") resumenPacientes[nombre].asistidas++;
    if (cita.estado === "Cancelada") resumenPacientes[nombre].canceladas++;
    if (cita.estado === "Programada") resumenPacientes[nombre].programadas++;
  });

  // Mostrar tabla
  Object.entries(resumenPacientes).forEach(([nombre, datos]) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${nombre}</td>
      <td>${datos.total}</td>
      <td>${datos.asistidas}</td>
      <td>${datos.canceladas}</td>
      <td>${datos.programadas}</td>
      <td>
        <button class="btn btn-sm btn-primary" onclick="verHistorial('${nombre}')">Ver historial</button>
      </td>
    `;
    tablaPacientes.appendChild(tr);
  });

  // Guardar el paciente seleccionado y redirigir
  window.verHistorial = (nombre) => {
    localStorage.setItem("pacienteSeleccionado", nombre);
    window.location.href = "detalle-paciente.html";
  };
});
